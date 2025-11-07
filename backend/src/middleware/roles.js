/**
 * Middleware to check if user has required role
 * @param {string[]} roles - Array of allowed roles
 */
const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.userRole) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        if (!roles.includes(req.userRole)) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission to access this resource',
                requiredRoles: roles,
                yourRole: req.userRole
            });
        }

        next();
    };
};

/**
 * Check if user is a student
 */
const isStudent = requireRole('student', 'instructor', 'admin');

/**
 * Check if user is an instructor
 */
const isInstructor = requireRole('instructor', 'admin');

/**
 * Check if user is an admin
 */
const isAdmin = requireRole('admin');

/**
 * Check if user owns the resource or is an admin
 * Expects req.params.id or req.params.userId to compare with req.userId
 */
const isOwnerOrAdmin = (req, res, next) => {
    const resourceOwnerId = req.params.id || req.params.userId || req.body.userId;

    if (req.userRole === 'admin' || req.userId === resourceOwnerId) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'You can only access your own resources'
    });
};

module.exports = {
    requireRole,
    isStudent,
    isInstructor,
    isAdmin,
    isOwnerOrAdmin
};

