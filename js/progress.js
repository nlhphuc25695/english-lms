// English Learning LMS - Progress Tracking System
// Uses localStorage to persist user progress

const Progress = {
    STORAGE_KEY: 'english_lms_progress',

    // Default progress structure
    getDefaultProgress() {
        return {
            user: {
                name: 'Learner',
                startDate: new Date().toISOString(),
                currentLevel: 'A2+ Business'
            },
            stats: {
                totalXP: 0,
                currentStreak: 0,
                longestStreak: 0,
                lastActiveDate: null,
                lessonsCompleted: 0,
                quizzesCompleted: 0,
                flashcardsReviewed: 0,
                totalStudyTime: 0 // in minutes
            },
            modules: {},
            lessons: {},
            quizScores: {},
            vocabulary: {}, // spaced repetition tracking
            achievements: [],
            dailyGoal: {
                target: 30, // minutes
                completed: 0
            }
        };
    },

    // Load progress from localStorage
    load() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.error('Failed to load progress:', e);
        }
        return this.getDefaultProgress();
    },

    // Save progress to localStorage
    save(progress) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(progress));
            return true;
        } catch (e) {
            console.error('Failed to save progress:', e);
            return false;
        }
    },

    // Get current progress
    get() {
        return this.load();
    },

    // Update streak
    updateStreak() {
        const progress = this.load();
        const today = new Date().toDateString();
        const lastActive = progress.stats.lastActiveDate;

        if (lastActive) {
            const lastDate = new Date(lastActive).toDateString();
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();

            if (lastDate === today) {
                // Already active today, no change
            } else if (lastDate === yesterdayStr) {
                // Active yesterday, increment streak
                progress.stats.currentStreak += 1;
                if (progress.stats.currentStreak > progress.stats.longestStreak) {
                    progress.stats.longestStreak = progress.stats.currentStreak;
                }
            } else {
                // Broke streak
                progress.stats.currentStreak = 1;
            }
        } else {
            progress.stats.currentStreak = 1;
        }

        progress.stats.lastActiveDate = new Date().toISOString();
        this.save(progress);
        return progress.stats.currentStreak;
    },

    // Mark lesson as complete
    completeLesson(lessonId, score = null) {
        const progress = this.load();

        if (!progress.lessons[lessonId]) {
            progress.lessons[lessonId] = {
                completed: true,
                completedAt: new Date().toISOString(),
                score: score
            };
            progress.stats.lessonsCompleted += 1;

            // Find lesson XP and add it
            const lesson = this.findLesson(lessonId);
            if (lesson && lesson.xp) {
                progress.stats.totalXP += lesson.xp;
            }
        } else if (score !== null) {
            // Update score if lesson already completed
            progress.lessons[lessonId].score = score;
        }

        this.save(progress);
        this.updateStreak();
        this.checkAchievements();

        return progress;
    },

    // Find lesson in course data
    findLesson(lessonId) {
        for (const module of courseData.modules) {
            const lesson = module.lessons.find(l => l.id === lessonId);
            if (lesson) return lesson;
        }
        return null;
    },

    // Check if lesson is completed
    isLessonCompleted(lessonId) {
        const progress = this.load();
        return progress.lessons[lessonId]?.completed || false;
    },

    // Get lesson score
    getLessonScore(lessonId) {
        const progress = this.load();
        return progress.lessons[lessonId]?.score || null;
    },

    // Save quiz score
    saveQuizScore(quizId, score, total) {
        const progress = this.load();

        progress.quizScores[quizId] = {
            score: score,
            total: total,
            percentage: Math.round((score / total) * 100),
            completedAt: new Date().toISOString()
        };
        progress.stats.quizzesCompleted += 1;

        this.save(progress);
        return progress.quizScores[quizId];
    },

    // Update vocabulary review (for spaced repetition)
    updateVocabulary(wordId, correct) {
        const progress = this.load();

        if (!progress.vocabulary[wordId]) {
            progress.vocabulary[wordId] = {
                reviewCount: 0,
                correctCount: 0,
                lastReviewed: null,
                nextReview: null,
                level: 0 // 0-5, higher = longer interval
            };
        }

        const vocab = progress.vocabulary[wordId];
        vocab.reviewCount += 1;
        vocab.lastReviewed = new Date().toISOString();

        if (correct) {
            vocab.correctCount += 1;
            vocab.level = Math.min(5, vocab.level + 1);
        } else {
            vocab.level = Math.max(0, vocab.level - 1);
        }

        // Calculate next review date based on level
        const intervals = [1, 2, 4, 7, 14, 30]; // days
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + intervals[vocab.level]);
        vocab.nextReview = nextDate.toISOString();

        progress.stats.flashcardsReviewed += 1;
        this.save(progress);

        return vocab;
    },

    // Get module completion percentage
    getModuleProgress(moduleId) {
        const progress = this.load();
        const module = courseData.modules.find(m => m.id === moduleId);

        if (!module) return 0;

        const completedLessons = module.lessons.filter(
            lesson => progress.lessons[lesson.id]?.completed
        ).length;

        return Math.round((completedLessons / module.lessons.length) * 100);
    },

    // Get overall course progress
    getOverallProgress() {
        const progress = this.load();
        let totalLessons = 0;
        let completedLessons = 0;

        courseData.modules.forEach(module => {
            totalLessons += module.lessons.length;
            completedLessons += module.lessons.filter(
                lesson => progress.lessons[lesson.id]?.completed
            ).length;
        });

        return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    },

    // Check and award achievements
    checkAchievements() {
        const progress = this.load();
        const newAchievements = [];

        // First lesson
        if (progress.stats.lessonsCompleted >= 1 && !progress.achievements.includes('first_lesson')) {
            progress.achievements.push('first_lesson');
            newAchievements.push('first_lesson');
        }

        // Streak achievements
        if (progress.stats.currentStreak >= 7 && !progress.achievements.includes('streak_7')) {
            progress.achievements.push('streak_7');
            newAchievements.push('streak_7');
        }
        if (progress.stats.currentStreak >= 30 && !progress.achievements.includes('streak_30')) {
            progress.achievements.push('streak_30');
            newAchievements.push('streak_30');
        }

        // Module completion
        for (let i = 1; i <= 6; i++) {
            const moduleProgress = this.getModuleProgress(i);
            const achievementId = `module_${i}`;
            if (moduleProgress === 100 && !progress.achievements.includes(achievementId)) {
                progress.achievements.push(achievementId);
                newAchievements.push(achievementId);
            }
        }

        // Vocabulary
        if (Object.keys(progress.vocabulary).length >= 100 && !progress.achievements.includes('vocab_100')) {
            progress.achievements.push('vocab_100');
            newAchievements.push('vocab_100');
        }

        // Course completion
        if (this.getOverallProgress() === 100 && !progress.achievements.includes('complete_course')) {
            progress.achievements.push('complete_course');
            newAchievements.push('complete_course');
        }

        this.save(progress);
        return newAchievements;
    },

    // Add XP
    addXP(amount) {
        const progress = this.load();
        progress.stats.totalXP += amount;
        this.save(progress);
        return progress.stats.totalXP;
    },

    // Add study time
    addStudyTime(minutes) {
        const progress = this.load();
        progress.stats.totalStudyTime += minutes;
        progress.dailyGoal.completed += minutes;
        this.save(progress);
    },

    // Reset daily goal
    resetDailyGoal() {
        const progress = this.load();
        progress.dailyGoal.completed = 0;
        this.save(progress);
    },

    // Get stats for dashboard
    getDashboardStats() {
        const progress = this.load();
        return {
            totalXP: progress.stats.totalXP,
            streak: progress.stats.currentStreak,
            lessonsCompleted: progress.stats.lessonsCompleted,
            overallProgress: this.getOverallProgress(),
            studyTime: progress.stats.totalStudyTime,
            achievements: progress.achievements.length
        };
    },

    // Reset all progress (for testing)
    reset() {
        localStorage.removeItem(this.STORAGE_KEY);
        return this.getDefaultProgress();
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Progress;
}
