require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

// Import routes
const authRoutes = require('./routes/auth.routes');
const coursesRoutes = require('./routes/courses.routes');
const categoriesRoutes = require('./routes/categories.routes');
const lessonsRoutes = require('./routes/lessons.routes');
const enrollmentsRoutes = require('./routes/enrollments.routes');
const progressRoutes = require('./routes/progress.routes');
const quizzesRoutes = require('./routes/quizzes.routes');
const reviewsRoutes = require('./routes/reviews.routes');
const commentsRoutes = require('./routes/comments.routes');
const certificatesRoutes = require('./routes/certificates.routes');
const wishlistsRoutes = require('./routes/wishlists.routes');
const notificationsRoutes = require('./routes/notifications.routes');
const usersRoutes = require('./routes/users.routes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// =====================================================
// Middleware
// =====================================================

// Security headers
app.use(helmet());

// Enable CORS
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Compress responses
app.use(compression());

// Parse JSON bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// =====================================================
// Routes
// =====================================================

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/lessons', lessonsRoutes);
app.use('/api/enrollments', enrollmentsRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/quizzes', quizzesRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/comments', commentsRoutes);
app.use('/api/certificates', certificatesRoutes);
app.use('/api/wishlists', wishlistsRoutes);
app.use('/api/notifications', notificationsRoutes);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// =====================================================
// Error Handler
// =====================================================
app.use(errorHandler);

// =====================================================
// Start Server
// =====================================================
app.listen(PORT, () => {
    console.log(`
    ╔══════════════════════════════════════════╗
    ║                                          ║
    ║   🎓 E-Learning Platform API Server     ║
    ║                                          ║
    ║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(24)} ║
    ║   Port: ${PORT.toString().padEnd(32)} ║
    ║   URL: http://localhost:${PORT.toString().padEnd(18)} ║
    ║                                          ║
    ║   Status: ✅ Running                     ║
    ║                                          ║
    ╚══════════════════════════════════════════╝
    `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Promise Rejection:', err);
    // Close server & exit process
    process.exit(1);
});

module.exports = app;

