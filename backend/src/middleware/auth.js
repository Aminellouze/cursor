const { supabase } = require('../config/supabase');

/**
 * Middleware to verify JWT token and attach user to request
 */
const authenticate = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'No token provided. Please authenticate.'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verify token with Supabase
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token. Please login again.'
            });
        }

        // Fetch user profile with role from database
        const { data: profile, error: profileError } = await supabase
            .from('users')
            .select('*')
            .eq('id', user.id)
            .single();

        if (profileError || !profile) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found'
            });
        }

        // Check if user is active
        if (!profile.is_active) {
            return res.status(403).json({
                success: false,
                message: 'Your account has been deactivated. Please contact support.'
            });
        }

        // Attach user and profile to request
        req.user = user;
        req.profile = profile;
        req.userId = user.id;
        req.userRole = profile.role;

        next();
    } catch (error) {
        console.error('Authentication error:', error);
        return res.status(500).json({
            success: false,
            message: 'Authentication failed',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

/**
 * Optional authentication - doesn't fail if no token provided
 * Useful for routes that work for both authenticated and guest users
 */
const optionalAuthenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            // No token provided, continue as guest
            req.user = null;
            req.profile = null;
            req.userId = null;
            req.userRole = null;
            return next();
        }

        const token = authHeader.split(' ')[1];

        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (!error && user) {
            const { data: profile } = await supabase
                .from('users')
                .select('*')
                .eq('id', user.id)
                .single();

            if (profile && profile.is_active) {
                req.user = user;
                req.profile = profile;
                req.userId = user.id;
                req.userRole = profile.role;
            }
        }

        next();
    } catch (error) {
        console.error('Optional authentication error:', error);
        // Continue as guest on error
        req.user = null;
        req.profile = null;
        req.userId = null;
        req.userRole = null;
        next();
    }
};

module.exports = {
    authenticate,
    optionalAuthenticate
};

