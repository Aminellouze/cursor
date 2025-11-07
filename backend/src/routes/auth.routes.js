const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { supabase } = require('../config/supabase');
const { asyncHandler } = require('../middleware/errorHandler');

// Validation rules
const signupValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('full_name').trim().notEmpty().withMessage('Full name is required'),
    body('role').optional().isIn(['student', 'instructor']).withMessage('Invalid role')
];

const loginValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required')
];

/**
 * @route   POST /api/auth/signup
 * @desc    Register new user
 * @access  Public
 */
router.post('/signup', signupValidation, asyncHandler(async (req, res) => {
    const { email, password, full_name, role = 'student' } = req.body;

    // Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password
    });

    if (authError) {
        return res.status(400).json({
            success: false,
            message: authError.message
        });
    }

    // Create user profile
    const { data: profile, error: profileError } = await supabase
        .from('users')
        .insert([{
            id: authData.user.id,
            email,
            full_name,
            role
        }])
        .select()
        .single();

    if (profileError) {
        return res.status(500).json({
            success: false,
            message: 'Error creating user profile',
            error: profileError.message
        });
    }

    res.status(201).json({
        success: true,
        message: 'Account created successfully. Please check your email to verify your account.',
        data: {
            user: authData.user,
            profile,
            session: authData.session
        }
    });
}));

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', loginValidation, asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Sign in with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });
    }

    // Fetch user profile
    const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();

    if (profileError || !profile) {
        return res.status(404).json({
            success: false,
            message: 'User profile not found'
        });
    }

    res.json({
        success: true,
        message: 'Login successful',
        data: {
            user: data.user,
            profile,
            session: data.session,
            access_token: data.session.access_token
        }
    });
}));

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post('/logout', authenticate, asyncHandler(async (req, res) => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        return res.status(500).json({
            success: false,
            message: 'Error logging out'
        });
    }

    res.json({
        success: true,
        message: 'Logged out successfully'
    });
}));

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/me', authenticate, asyncHandler(async (req, res) => {
    res.json({
        success: true,
        data: {
            user: req.user,
            profile: req.profile
        }
    });
}));

/**
 * @route   POST /api/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
router.post('/refresh', asyncHandler(async (req, res) => {
    const { refresh_token } = req.body;

    if (!refresh_token) {
        return res.status(400).json({
            success: false,
            message: 'Refresh token required'
        });
    }

    const { data, error } = await supabase.auth.refreshSession({
        refresh_token
    });

    if (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid refresh token'
        });
    }

    res.json({
        success: true,
        data: {
            session: data.session,
            access_token: data.session.access_token
        }
    });
}));

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Request password reset
 * @access  Public
 */
router.post('/forgot-password', asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'Email is required'
        });
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.FRONTEND_URL}/reset-password`
    });

    if (error) {
        return res.status(500).json({
            success: false,
            message: 'Error sending reset email'
        });
    }

    res.json({
        success: true,
        message: 'Password reset email sent. Please check your inbox.'
    });
}));

/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password with token
 * @access  Public
 */
router.post('/reset-password', asyncHandler(async (req, res) => {
    const { password } = req.body;

    if (!password || password.length < 6) {
        return res.status(400).json({
            success: false,
            message: 'Password must be at least 6 characters'
        });
    }

    const { error } = await supabase.auth.updateUser({
        password
    });

    if (error) {
        return res.status(500).json({
            success: false,
            message: 'Error resetting password'
        });
    }

    res.json({
        success: true,
        message: 'Password reset successful. You can now login with your new password.'
    });
}));

module.exports = router;

