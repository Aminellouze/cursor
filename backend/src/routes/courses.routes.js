const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { asyncHandler } = require('../middleware/errorHandler');
const { authenticate, optionalAuthenticate } = require('../middleware/auth');
const { isInstructor } = require('../middleware/roles');

// Get all courses (with filters)
router.get('/', optionalAuthenticate, asyncHandler(async (req, res) => {
    const { category, level, search, page = 1, limit = 12 } = req.query;
    
    let query = supabase
        .from('courses')
        .select(`
            *,
            instructor:users!instructor_id(id, full_name, avatar_url, title),
            category:categories(id, name, slug, icon, color)
        `, { count: 'exact' })
        .eq('status', 'published');

    if (category) query = query.eq('category_id', category);
    if (level) query = query.eq('level', level);
    if (search) query = query.ilike('title', `%${search}%`);

    const from = (page - 1) * limit;
    const { data, error, count } = await query.range(from, from + limit - 1).order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
        success: true,
        count: data.length,
        totalCount: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        data
    });
}));

// Get single course
router.get('/:id', optionalAuthenticate, asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('courses')
        .select(`
            *,
            instructor:users!instructor_id(id, full_name, avatar_url, bio, title),
            category:categories(id, name, slug, icon, color),
            sections(
                *,
                lessons(*)
            )
        `)
        .eq('id', req.params.id)
        .single();

    if (error || !data) {
        return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is enrolled
    let isEnrolled = false;
    if (req.userId) {
        const { data: enrollment } = await supabase
            .from('enrollments')
            .select('id')
            .eq('student_id', req.userId)
            .eq('course_id', req.params.id)
            .single();
        isEnrolled = !!enrollment;
    }

    res.json({ success: true, data: { ...data, isEnrolled } });
}));

// Create course
router.post('/', authenticate, isInstructor, asyncHandler(async (req, res) => {
    const courseData = {
        ...req.body,
        instructor_id: req.userId,
        status: 'draft'
    };

    const { data, error } = await supabase
        .from('courses')
        .insert([courseData])
        .select()
        .single();

    if (error) throw error;

    res.status(201).json({ success: true, data });
}));

// Update course
router.put('/:id', authenticate, isInstructor, asyncHandler(async (req, res) => {
    // Verify ownership
    const { data: course } = await supabase
        .from('courses')
        .select('instructor_id')
        .eq('id', req.params.id)
        .single();

    if (!course || (course.instructor_id !== req.userId && req.userRole !== 'admin')) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const { data, error } = await supabase
        .from('courses')
        .update(req.body)
        .eq('id', req.params.id)
        .select()
        .single();

    if (error) throw error;

    res.json({ success: true, data });
}));

// Delete course
router.delete('/:id', authenticate, isInstructor, asyncHandler(async (req, res) => {
    const { data: course } = await supabase
        .from('courses')
        .select('instructor_id')
        .eq('id', req.params.id)
        .single();

    if (!course || (course.instructor_id !== req.userId && req.userRole !== 'admin')) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', req.params.id);

    if (error) throw error;

    res.json({ success: true, message: 'Course deleted successfully' });
}));

module.exports = router;
