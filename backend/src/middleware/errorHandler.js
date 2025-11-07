/**
 * Custom Error Class
 */
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Global Error Handler Middleware
 */
const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;
    error.statusCode = err.statusCode || 500;

    // Log error for debugging
    if (process.env.NODE_ENV === 'development') {
        console.error('Error:', {
            message: error.message,
            statusCode: error.statusCode,
            stack: err.stack,
            path: req.path,
            method: req.method
        });
    } else {
        console.error('Error:', error.message);
    }

    // Supabase errors
    if (err.code === 'PGRST116') {
        error.message = 'Resource not found';
        error.statusCode = 404;
    }

    if (err.code === '23505') {
        error.message = 'Duplicate field value. Please use another value';
        error.statusCode = 400;
    }

    if (err.code === '23503') {
        error.message = 'Referenced resource does not exist';
        error.statusCode = 400;
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        error.message = 'Invalid token. Please login again';
        error.statusCode = 401;
    }

    if (err.name === 'TokenExpiredError') {
        error.message = 'Token expired. Please login again';
        error.statusCode = 401;
    }

    // Validation errors
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        error.message = `Invalid input data. ${errors.join('. ')}`;
        error.statusCode = 400;
    }

    // Multer errors (file upload)
    if (err.name === 'MulterError') {
        if (err.code === 'LIMIT_FILE_SIZE') {
            error.message = 'File too large. Maximum size is 10MB';
        } else {
            error.message = `File upload error: ${err.message}`;
        }
        error.statusCode = 400;
    }

    // Cloudinary errors
    if (err.http_code) {
        error.message = 'File upload failed. Please try again';
        error.statusCode = 500;
    }

    // Send error response
    res.status(error.statusCode).json({
        success: false,
        error: error.message,
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack,
            originalError: err
        })
    });
};

/**
 * Async handler to wrap async route handlers
 * Eliminates need for try-catch in every route
 */
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = errorHandler;
module.exports.AppError = AppError;
module.exports.asyncHandler = asyncHandler;

