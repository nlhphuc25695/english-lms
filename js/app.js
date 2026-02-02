// English Learning LMS - Main Application
// Controls UI rendering and interactions

const App = {
    // Initialize the application
    init() {
        this.updateStreak();
        this.renderUI();
        this.attachEventListeners();
        this.showDailyTip();
    },

    // Update streak on page load
    updateStreak() {
        Progress.updateStreak();
    },

    // Show random daily tip
    showDailyTip() {
        const tipElement = document.getElementById('daily-tip');
        if (tipElement && dailyTips.length > 0) {
            const randomTip = dailyTips[Math.floor(Math.random() * dailyTips.length)];
            tipElement.textContent = randomTip;
        }
    },

    // Render dashboard stats
    renderDashboardStats() {
        const stats = Progress.getDashboardStats();

        // Update stat values
        this.updateElement('stat-xp', stats.totalXP.toLocaleString());
        this.updateElement('stat-streak', stats.streak);
        this.updateElement('stat-lessons', stats.lessonsCompleted);
        this.updateElement('stat-progress', stats.overallProgress + '%');

        // Update progress bar
        const progressBar = document.querySelector('.overall-progress .progress-bar-fill');
        if (progressBar) {
            progressBar.style.width = stats.overallProgress + '%';
        }
    },

    // Render module cards
    renderModuleCards() {
        const container = document.getElementById('modules-grid');
        if (!container) return;

        container.innerHTML = courseData.modules.map(module => {
            const progress = Progress.getModuleProgress(module.id);
            const isLocked = module.id > 1 && Progress.getModuleProgress(module.id - 1) < 50;

            return `
                <a href="modules/module-${module.id}.html" class="module-card month-${module.month} ${isLocked ? 'locked' : ''}" data-module="${module.id}">
                    <div class="module-header flex items-center gap-md">
                        <div class="module-number">${module.icon}</div>
                        <div>
                            <span class="badge badge-${module.color}">Tháng ${module.month}</span>
                        </div>
                    </div>
                    <h3>${module.title}</h3>
                    <p class="text-muted">${module.titleVi}</p>
                    <p>${module.description}</p>
                    <div class="module-meta">
                        <span>📚 ${module.lessons.length} bài học</span>
                        <span>⏱️ ${module.duration}</span>
                    </div>
                    <div class="progress-bar mt-md">
                        <div class="progress-bar-fill" style="width: ${progress}%"></div>
                    </div>
                    <div class="flex justify-between mt-sm">
                        <span class="text-muted text-sm">${progress}% hoàn thành</span>
                        ${isLocked ? '<span class="text-muted">🔒 Chưa mở khóa</span>' : ''}
                    </div>
                </a>
            `;
        }).join('');
    },

    // Render lesson list for a module
    renderLessonList(moduleId) {
        const container = document.getElementById('lesson-list');
        if (!container) return;

        const module = courseData.modules.find(m => m.id === moduleId);
        if (!module) return;

        container.innerHTML = module.lessons.map((lesson, index) => {
            const isCompleted = Progress.isLessonCompleted(lesson.id);
            const typeIcon = this.getLessonTypeIcon(lesson.type);

            return `
                <a href="../lessons/${lesson.file}" class="lesson-item ${isCompleted ? 'completed' : ''}" data-lesson="${lesson.id}">
                    <div class="lesson-status ${isCompleted ? 'completed' : ''}">
                        ${isCompleted ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>' : ''}
                    </div>
                    <div class="lesson-info">
                        <div class="lesson-title">${index + 1}. ${lesson.title}</div>
                        <div class="lesson-meta">
                            <span class="lesson-type">${typeIcon} ${this.getLessonTypeName(lesson.type)}</span>
                            <span>⏱️ ${lesson.duration}</span>
                            <span>⭐ ${lesson.xp} XP</span>
                        </div>
                    </div>
                    <div class="lesson-arrow">→</div>
                </a>
            `;
        }).join('');
    },

    // Get icon for lesson type
    getLessonTypeIcon(type) {
        const icons = {
            reading: '📖',
            flashcard: '🎴',
            quiz: '📝',
            speaking: '🗣️',
            listening: '🎧',
            writing: '✍️'
        };
        return icons[type] || '📚';
    },

    // Get Vietnamese name for lesson type
    getLessonTypeName(type) {
        const names = {
            reading: 'Đọc',
            flashcard: 'Flashcards',
            quiz: 'Quiz',
            speaking: 'Nói',
            listening: 'Nghe',
            writing: 'Viết'
        };
        return names[type] || type;
    },

    // Render achievements
    renderAchievements() {
        const container = document.getElementById('achievements-grid');
        if (!container) return;

        const progress = Progress.get();

        container.innerHTML = achievements.map(achievement => {
            const isUnlocked = progress.achievements.includes(achievement.id);

            return `
                <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">${isUnlocked ? achievement.icon : '🔒'}</div>
                    <div class="achievement-title">${achievement.title}</div>
                    <div class="achievement-desc">${achievement.description}</div>
                </div>
            `;
        }).join('');
    },

    // Update element text content safely
    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    },

    // Render UI based on current page
    renderUI() {
        this.renderDashboardStats();
        this.renderModuleCards();
        this.renderAchievements();

        // Check for module page
        const moduleId = this.getCurrentModuleId();
        if (moduleId) {
            this.renderLessonList(moduleId);
        }
    },

    // Get current module ID from URL
    getCurrentModuleId() {
        const match = window.location.pathname.match(/module-(\d+)/);
        return match ? parseInt(match[1]) : null;
    },

    // Get current lesson ID from URL
    getCurrentLessonId() {
        const match = window.location.pathname.match(/lessons\/(.+)\.html/);
        return match ? match[1] : null;
    },

    // Attach event listeners
    attachEventListeners() {
        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }

        // Complete lesson button
        const completeBtn = document.getElementById('complete-lesson');
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                const lessonId = this.getCurrentLessonId();
                if (lessonId) {
                    Progress.completeLesson(lessonId);
                    this.showNotification('🎉 Bài học hoàn thành!', 'success');
                    completeBtn.textContent = '✓ Đã hoàn thành';
                    completeBtn.disabled = true;
                    completeBtn.classList.add('btn-success');
                }
            });
        }
    },

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Navigate to module
    navigateToModule(moduleId) {
        window.location.href = `modules/module-${moduleId}.html`;
    },

    // Navigate to lesson
    navigateToLesson(lessonId) {
        window.location.href = `lessons/${lessonId}.html`;
    }
};

// Flashcard Component
const Flashcard = {
    currentIndex: 0,
    cards: [],
    isFlipped: false,

    init(vocabulary) {
        this.cards = vocabulary;
        this.currentIndex = 0;
        this.isFlipped = false;
        this.render();
        this.attachEventListeners();
    },

    render() {
        const container = document.getElementById('flashcard-container');
        if (!container || this.cards.length === 0) return;

        const card = this.cards[this.currentIndex];

        container.innerHTML = `
            <div class="flashcard-progress">
                <span>${this.currentIndex + 1} / ${this.cards.length}</span>
                <div class="progress-bar">
                    <div class="progress-bar-fill" style="width: ${((this.currentIndex + 1) / this.cards.length) * 100}%"></div>
                </div>
            </div>
            <div class="flashcard ${this.isFlipped ? 'flipped' : ''}" id="flashcard">
                <div class="flashcard-face flashcard-front">
                    <div class="flashcard-word">${card.word}</div>
                    <div class="flashcard-phonetic">${card.phonetic || ''}</div>
                    <div class="flashcard-hint">Click để xem nghĩa</div>
                </div>
                <div class="flashcard-face flashcard-back">
                    <div class="flashcard-definition">${card.meaning}</div>
                    <div class="flashcard-example">"${card.example}"</div>
                </div>
            </div>
            <div class="flashcard-actions">
                <button class="btn btn-secondary" id="flashcard-prev" ${this.currentIndex === 0 ? 'disabled' : ''}>
                    ← Trước
                </button>
                <button class="btn btn-outline" id="flashcard-flip">
                    🔄 Lật thẻ
                </button>
                <button class="btn btn-primary" id="flashcard-next">
                    ${this.currentIndex === this.cards.length - 1 ? 'Hoàn thành ✓' : 'Tiếp →'}
                </button>
            </div>
            <div class="flashcard-feedback mt-lg">
                <button class="btn btn-sm" id="mark-known" style="background: var(--accent-green); color: white;">
                    ✓ Đã biết
                </button>
                <button class="btn btn-sm" id="mark-unknown" style="background: var(--accent-orange); color: white;">
                    ✗ Chưa biết
                </button>
            </div>
        `;
    },

    attachEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.id === 'flashcard' || e.target.closest('#flashcard') || e.target.id === 'flashcard-flip') {
                this.flip();
            }
            if (e.target.id === 'flashcard-next') {
                this.next();
            }
            if (e.target.id === 'flashcard-prev') {
                this.prev();
            }
            if (e.target.id === 'mark-known') {
                this.markKnown();
            }
            if (e.target.id === 'mark-unknown') {
                this.markUnknown();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                this.flip();
            }
            if (e.key === 'ArrowRight') {
                this.next();
            }
            if (e.key === 'ArrowLeft') {
                this.prev();
            }
        });
    },

    flip() {
        this.isFlipped = !this.isFlipped;
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.classList.toggle('flipped', this.isFlipped);
        }
    },

    next() {
        if (this.currentIndex < this.cards.length - 1) {
            this.currentIndex++;
            this.isFlipped = false;
            this.render();
        } else {
            // Complete flashcard session
            const lessonId = App.getCurrentLessonId();
            if (lessonId) {
                Progress.completeLesson(lessonId);
                App.showNotification('🎉 Flashcards hoàn thành!', 'success');
            }
        }
    },

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.isFlipped = false;
            this.render();
        }
    },

    markKnown() {
        const card = this.cards[this.currentIndex];
        Progress.updateVocabulary(card.word, true);
        this.next();
    },

    markUnknown() {
        const card = this.cards[this.currentIndex];
        Progress.updateVocabulary(card.word, false);
        this.next();
    }
};

// Quiz Component
const Quiz = {
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,

    init(questions) {
        this.questions = questions;
        this.currentIndex = 0;
        this.score = 0;
        this.answered = false;
        this.render();
    },

    render() {
        const container = document.getElementById('quiz-container');
        if (!container || this.questions.length === 0) return;

        const question = this.questions[this.currentIndex];

        container.innerHTML = `
            <div class="quiz-progress">
                <span>Câu ${this.currentIndex + 1} / ${this.questions.length}</span>
                <span class="quiz-score">Điểm: ${this.score}</span>
            </div>
            <div class="progress-bar mb-lg">
                <div class="progress-bar-fill" style="width: ${((this.currentIndex + 1) / this.questions.length) * 100}%"></div>
            </div>
            <div class="quiz-question">
                <div class="quiz-question-text">${question.question}</div>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" data-index="${index}" ${this.answered ? 'disabled' : ''}>
                            <span class="quiz-option-marker">${String.fromCharCode(65 + index)}</span>
                            <span>${option}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
            <div id="quiz-feedback" class="quiz-feedback hidden"></div>
            <div class="quiz-actions mt-lg">
                <button class="btn btn-primary hidden" id="quiz-next">
                    ${this.currentIndex === this.questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}
                </button>
            </div>
        `;

        this.attachEventListeners();
    },

    attachEventListeners() {
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                if (!this.answered) {
                    this.checkAnswer(parseInt(option.dataset.index));
                }
            });
        });

        const nextBtn = document.getElementById('quiz-next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.next());
        }
    },

    checkAnswer(selectedIndex) {
        this.answered = true;
        const question = this.questions[this.currentIndex];
        const isCorrect = selectedIndex === question.correct;

        if (isCorrect) {
            this.score++;
        }

        // Update UI
        const options = document.querySelectorAll('.quiz-option');
        options.forEach((option, index) => {
            option.disabled = true;
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        // Show feedback
        const feedback = document.getElementById('quiz-feedback');
        if (feedback) {
            feedback.classList.remove('hidden');
            feedback.innerHTML = `
                <div class="${isCorrect ? 'text-green' : 'text-orange'}">
                    ${isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng'}
                </div>
                <p>${question.explanation || ''}</p>
            `;
        }

        // Show next button
        const nextBtn = document.getElementById('quiz-next');
        if (nextBtn) {
            nextBtn.classList.remove('hidden');
        }
    },

    next() {
        if (this.currentIndex < this.questions.length - 1) {
            this.currentIndex++;
            this.answered = false;
            this.render();
        } else {
            this.showResults();
        }
    },

    showResults() {
        const container = document.getElementById('quiz-container');
        if (!container) return;

        const percentage = Math.round((this.score / this.questions.length) * 100);
        const isPassing = percentage >= 70;

        // Save quiz score
        const lessonId = App.getCurrentLessonId();
        if (lessonId) {
            Progress.saveQuizScore(lessonId, this.score, this.questions.length);
            if (isPassing) {
                Progress.completeLesson(lessonId, percentage);
            }
        }

        container.innerHTML = `
            <div class="quiz-results text-center">
                <div class="results-icon">${isPassing ? '🎉' : '📚'}</div>
                <h2>${isPassing ? 'Xuất sắc!' : 'Cần ôn lại'}</h2>
                <div class="results-score">
                    <span class="score-number">${this.score}</span>
                    <span class="score-total">/ ${this.questions.length}</span>
                </div>
                <div class="results-percentage ${isPassing ? 'text-green' : 'text-orange'}">
                    ${percentage}%
                </div>
                <p class="mt-lg">
                    ${isPassing
                ? 'Bạn đã nắm vững kiến thức! Tiếp tục phát huy nhé.'
                : 'Hãy ôn lại bài học và thử lại quiz này.'}
                </p>
                <div class="results-actions mt-xl">
                    <button class="btn btn-secondary" onclick="Quiz.init(Quiz.questions)">
                        Làm lại Quiz
                    </button>
                    <a href="javascript:history.back()" class="btn btn-primary">
                        Quay lại Module
                    </a>
                </div>
            </div>
        `;
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
