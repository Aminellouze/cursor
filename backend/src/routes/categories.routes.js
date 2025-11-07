const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { asyncHandler } = require('../middleware/errorHandler');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/roles');

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get('/', asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

    if (error) throw error;

    res.json({
        success: true,
        count: data.length,
        data
    });
}));

/**
 * @route   GET /api/categories/:id
 * @desc    Get category by ID
 * @access  Public
 */
router.get('/:id', asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', req.params.id)
        .single();

    if (error || !data) {
        return res.status(404).json({
            success: false,
            message: 'Category not found'
        });
    }

    res.json({
        success: true,
        data
    });
}));

/**
 * @route   POST /api/categories
 * @desc    Create new category
 * @access  Private (Admin only)
 */
router.post('/', authenticate, isAdmin, asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('categories')
        .insert([req.body])
        .select()
        .single();

    if (error) throw error;

    res.status(201).json({
        success: true,
        data
    });
}));

/**
 * @route   PUT /api/categories/:id
 * @desc    Update category
 * @access  Private (Admin only)
 */
router.put('/:id', authenticate, isAdmin, asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('categories')
        .update(req.body)
        .eq('id', req.params.id)
        .select()
        .single();

    if (error) throw error;

    res.json({
        success: true,
        data
    });
}));

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete category
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, isAdmin, asyncHandler(async (req, res) => {
    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', req.params.id);

    if (error) throw error;

    res.json({
        success: true,
        message: 'Category deleted successfully'
    });
}));

module.exports = router;
