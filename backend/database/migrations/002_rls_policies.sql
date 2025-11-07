-- =====================================================
-- Row Level Security (RLS) Policies
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- USERS POLICIES
-- =====================================================

-- Users can read all public user profiles
CREATE POLICY "Users can view all profiles" ON users FOR SELECT USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON users FOR UPDATE 
    USING (auth.uid() = id);

-- Users can insert their own profile (during signup)
CREATE POLICY "Users can insert own profile" ON users FOR INSERT 
    WITH CHECK (auth.uid() = id);

-- =====================================================
-- CATEGORIES POLICIES
-- =====================================================

-- Everyone can view active categories
CREATE POLICY "Anyone can view categories" ON categories FOR SELECT 
    USING (is_active = true);

-- Only admins can manage categories
CREATE POLICY "Admins can manage categories" ON categories FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() AND users.role = 'admin'
        )
    );

-- =====================================================
-- COURSES POLICIES
-- =====================================================

-- Anyone can view published courses
CREATE POLICY "Anyone can view published courses" ON courses FOR SELECT 
    USING (status = 'published');

-- Instructors can view their own courses (any status)
CREATE POLICY "Instructors can view own courses" ON courses FOR SELECT 
    USING (instructor_id = auth.uid());

-- Instructors can create courses
CREATE POLICY "Instructors can create courses" ON courses FOR INSERT 
    WITH CHECK (
        instructor_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() AND users.role IN ('instructor', 'admin')
        )
    );

-- Instructors can update their own courses
CREATE POLICY "Instructors can update own courses" ON courses FOR UPDATE 
    USING (instructor_id = auth.uid());

-- Instructors can delete their own draft courses
CREATE POLICY "Instructors can delete own draft courses" ON courses FOR DELETE 
    USING (instructor_id = auth.uid() AND status = 'draft');

-- Admins can do everything with courses
CREATE POLICY "Admins can manage all courses" ON courses FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() AND users.role = 'admin'
        )
    );

-- =====================================================
-- SECTIONS POLICIES
-- =====================================================

-- Anyone can view sections of published courses
CREATE POLICY "Anyone can view sections" ON sections FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = sections.course_id 
            AND (courses.status = 'published' OR courses.instructor_id = auth.uid())
        )
    );

-- Instructors can manage sections of their courses
CREATE POLICY "Instructors can manage own course sections" ON sections FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = sections.course_id AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- LESSONS POLICIES
-- =====================================================

-- Anyone can view preview lessons
CREATE POLICY "Anyone can view preview lessons" ON lessons FOR SELECT 
    USING (is_preview = true);

-- Students can view lessons of enrolled courses
CREATE POLICY "Students can view enrolled course lessons" ON lessons FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE enrollments.course_id = lessons.course_id 
            AND enrollments.student_id = auth.uid()
            AND enrollments.status = 'active'
        )
    );

-- Instructors can view and manage lessons of their courses
CREATE POLICY "Instructors can manage own course lessons" ON lessons FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = lessons.course_id AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- QUIZZES POLICIES
-- =====================================================

-- Students can view quizzes of enrolled courses
CREATE POLICY "Students can view enrolled course quizzes" ON quizzes FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE enrollments.course_id = quizzes.course_id 
            AND enrollments.student_id = auth.uid()
            AND enrollments.status = 'active'
        )
    );

-- Instructors can manage quizzes of their courses
CREATE POLICY "Instructors can manage own course quizzes" ON quizzes FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = quizzes.course_id AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- QUIZ QUESTIONS POLICIES
-- =====================================================

-- Students can view questions of enrolled course quizzes
CREATE POLICY "Students can view enrolled quiz questions" ON quiz_questions FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM quizzes 
            JOIN enrollments ON enrollments.course_id = quizzes.course_id
            WHERE quizzes.id = quiz_questions.quiz_id 
            AND enrollments.student_id = auth.uid()
            AND enrollments.status = 'active'
        )
    );

-- Instructors can manage questions of their course quizzes
CREATE POLICY "Instructors can manage own quiz questions" ON quiz_questions FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM quizzes 
            JOIN courses ON courses.id = quizzes.course_id
            WHERE quizzes.id = quiz_questions.quiz_id 
            AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- ENROLLMENTS POLICIES
-- =====================================================

-- Students can view their own enrollments
CREATE POLICY "Students can view own enrollments" ON enrollments FOR SELECT 
    USING (student_id = auth.uid());

-- Students can create enrollments (enroll in courses)
CREATE POLICY "Students can enroll in courses" ON enrollments FOR INSERT 
    WITH CHECK (student_id = auth.uid());

-- Students can update their own enrollments
CREATE POLICY "Students can update own enrollments" ON enrollments FOR UPDATE 
    USING (student_id = auth.uid());

-- Instructors can view enrollments of their courses
CREATE POLICY "Instructors can view course enrollments" ON enrollments FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = enrollments.course_id AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- LESSON PROGRESS POLICIES
-- =====================================================

-- Students can view and update their own progress
CREATE POLICY "Students can manage own progress" ON lesson_progress FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE enrollments.id = lesson_progress.enrollment_id 
            AND enrollments.student_id = auth.uid()
        )
    );

-- Instructors can view progress of their course students
CREATE POLICY "Instructors can view course progress" ON lesson_progress FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            JOIN courses ON courses.id = enrollments.course_id
            WHERE enrollments.id = lesson_progress.enrollment_id 
            AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- QUIZ ATTEMPTS POLICIES
-- =====================================================

-- Students can view their own quiz attempts
CREATE POLICY "Students can view own attempts" ON quiz_attempts FOR SELECT 
    USING (student_id = auth.uid());

-- Students can create quiz attempts
CREATE POLICY "Students can submit quiz attempts" ON quiz_attempts FOR INSERT 
    WITH CHECK (student_id = auth.uid());

-- Instructors can view quiz attempts of their course students
CREATE POLICY "Instructors can view course quiz attempts" ON quiz_attempts FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM quizzes 
            JOIN courses ON courses.id = quizzes.course_id
            WHERE quizzes.id = quiz_attempts.quiz_id 
            AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- CERTIFICATES POLICIES
-- =====================================================

-- Students can view their own certificates
CREATE POLICY "Students can view own certificates" ON certificates FOR SELECT 
    USING (student_id = auth.uid());

-- System can create certificates (via service role)
CREATE POLICY "Service can create certificates" ON certificates FOR INSERT 
    WITH CHECK (true);

-- Instructors can view certificates for their courses
CREATE POLICY "Instructors can view course certificates" ON certificates FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE courses.id = certificates.course_id AND courses.instructor_id = auth.uid()
        )
    );

-- =====================================================
-- REVIEWS POLICIES
-- =====================================================

-- Anyone can view public reviews
CREATE POLICY "Anyone can view public reviews" ON reviews FOR SELECT 
    USING (is_public = true);

-- Students can view their own reviews (public or private)
CREATE POLICY "Students can view own reviews" ON reviews FOR SELECT 
    USING (student_id = auth.uid());

-- Students can create reviews for enrolled courses
CREATE POLICY "Students can create reviews" ON reviews FOR INSERT 
    WITH CHECK (
        student_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE enrollments.id = reviews.enrollment_id 
            AND enrollments.student_id = auth.uid()
        )
    );

-- Students can update their own reviews
CREATE POLICY "Students can update own reviews" ON reviews FOR UPDATE 
    USING (student_id = auth.uid());

-- Students can delete their own reviews
CREATE POLICY "Students can delete own reviews" ON reviews FOR DELETE 
    USING (student_id = auth.uid());

-- =====================================================
-- COMMENTS POLICIES
-- =====================================================

-- Anyone can view comments (for now - can be restricted later)
CREATE POLICY "Anyone can view comments" ON comments FOR SELECT USING (true);

-- Authenticated users can create comments
CREATE POLICY "Users can create comments" ON comments FOR INSERT 
    WITH CHECK (user_id = auth.uid());

-- Users can update their own comments
CREATE POLICY "Users can update own comments" ON comments FOR UPDATE 
    USING (user_id = auth.uid());

-- Users can delete their own comments
CREATE POLICY "Users can delete own comments" ON comments FOR DELETE 
    USING (user_id = auth.uid());

-- =====================================================
-- WISHLISTS POLICIES
-- =====================================================

-- Students can view their own wishlist
CREATE POLICY "Students can view own wishlist" ON wishlists FOR SELECT 
    USING (student_id = auth.uid());

-- Students can add to wishlist
CREATE POLICY "Students can add to wishlist" ON wishlists FOR INSERT 
    WITH CHECK (student_id = auth.uid());

-- Students can remove from wishlist
CREATE POLICY "Students can remove from wishlist" ON wishlists FOR DELETE 
    USING (student_id = auth.uid());

-- =====================================================
-- NOTIFICATIONS POLICIES
-- =====================================================

-- Users can view their own notifications
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT 
    USING (user_id = auth.uid());

-- System can create notifications (via service role)
CREATE POLICY "Service can create notifications" ON notifications FOR INSERT 
    WITH CHECK (true);

-- Users can update their own notifications (mark as read)
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE 
    USING (user_id = auth.uid());

-- Users can delete their own notifications
CREATE POLICY "Users can delete own notifications" ON notifications FOR DELETE 
    USING (user_id = auth.uid());

