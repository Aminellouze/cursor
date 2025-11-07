const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { asyncHandler } = require('../middleware/errorHandler');
const { authenticate } = require('../middleware/auth');
const { isOwnerOrAdmin } = require('../middleware/roles');

router.get('/:id', authenticate, asyncHandler(async (req, res) => {
    const { data, error } = await supabase
        .from('users')
        .select('id, email, full_name, role, avatar_url, bio, title, website_url, linkedin_url, github_url, created_at')
        .eq('id', req.params.id)
        .single();

    if (error || !data) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data });
}));

router.put('/:id', authenticate, isOwnerOrAdmin, asyncHandler(async (req, res) => {
    const { full_name, bio, title, avatar_url, website_url, linkedin_url, github_url } = req.body;
    
    const { data, error } = await supabase
        .from('users')
        .update({ full_name, bio, title, avatar_url, website_url, linkedin_url, github_url })
        .eq('id', req.params.id)
        .select()
        .single();

    if (error) throw error;

    res.json({ success: true, data });
}));

module.exports = router;
