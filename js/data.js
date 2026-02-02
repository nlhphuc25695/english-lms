// English Learning LMS - Course Data
// Contains all module and lesson information

const courseData = {
    title: "Business English for Marketing Professionals",
    description: "Lộ trình 6 tháng hoàn thiện tiếng Anh cho giao tiếp công sở và thuyết trình marketing",
    targetLevel: "B1+ Professional",
    startLevel: "A2+ Business",

    modules: [
        {
            id: 1,
            month: 1,
            title: "Pronunciation Boot Camp",
            titleVi: "Luyện Phát Âm Cơ Bản",
            description: "Sửa lỗi phát âm đuôi -ed, ending sounds, và word linking để giao tiếp rõ ràng hơn",
            icon: "🎙️",
            color: "blue",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m1-l1",
                    file: "m1-l1-ed-endings.html",
                    title: "-ed Endings Pronunciation",
                    titleVi: "Phát âm đuôi -ed",
                    type: "reading",
                    duration: "15 min",
                    xp: 50,
                    content: {
                        intro: "Học cách phát âm 3 dạng đuôi -ed: /ɪd/, /t/, và /d/",
                        sections: [
                            {
                                title: "Rule 1: /ɪd/ sound",
                                content: "Dùng sau động từ kết thúc bằng /t/ hoặc /d/",
                                examples: ["targeted", "added", "updated", "decided", "wanted"]
                            },
                            {
                                title: "Rule 2: /t/ sound",
                                content: "Dùng sau âm vô thanh: /p/, /k/, /f/, /s/, /ʃ/, /tʃ/",
                                examples: ["launched", "reached", "increased", "stopped", "watched"]
                            },
                            {
                                title: "Rule 3: /d/ sound",
                                content: "Dùng sau nguyên âm và các âm hữu thanh khác",
                                examples: ["engaged", "improved", "analyzed", "called", "opened"]
                            }
                        ]
                    }
                },
                {
                    id: "m1-l2",
                    file: "m1-l2-vocabulary.html",
                    title: "Marketing Vocabulary with -ed",
                    titleVi: "Từ vựng Marketing với đuôi -ed",
                    type: "flashcard",
                    duration: "10 min",
                    xp: 30,
                    vocabulary: [
                        { word: "launched", phonetic: "/lɔːntʃt/", meaning: "ra mắt, khởi động", example: "We launched the campaign last week." },
                        { word: "targeted", phonetic: "/ˈtɑːɡɪtɪd/", meaning: "nhắm mục tiêu", example: "The ads targeted young professionals." },
                        { word: "engaged", phonetic: "/ɪnˈɡeɪdʒd/", meaning: "tương tác", example: "Users engaged with our content." },
                        { word: "increased", phonetic: "/ɪnˈkriːst/", meaning: "tăng lên", example: "Sales increased by 20%." },
                        { word: "analyzed", phonetic: "/ˈænəlaɪzd/", meaning: "phân tích", example: "We analyzed the campaign data." },
                        { word: "optimized", phonetic: "/ˈɒptɪmaɪzd/", meaning: "tối ưu hóa", example: "The landing page was optimized for mobile." },
                        { word: "improved", phonetic: "/ɪmˈpruːvd/", meaning: "cải thiện", example: "Conversion rates improved significantly." },
                        { word: "reached", phonetic: "/riːtʃt/", meaning: "đạt đến, tiếp cận", example: "The post reached 1 million users." }
                    ]
                },
                {
                    id: "m1-l3",
                    file: "m1-l3-quiz.html",
                    title: "Pronunciation Practice Quiz",
                    titleVi: "Quiz Luyện Phát Âm",
                    type: "quiz",
                    duration: "10 min",
                    xp: 40,
                    questions: [
                        {
                            question: "Từ 'launched' được phát âm với đuôi:",
                            options: ["/ɪd/", "/t/", "/d/"],
                            correct: 1,
                            explanation: "'Launched' kết thúc bằng âm /tʃ/ (vô thanh), nên đuôi -ed phát âm là /t/"
                        },
                        {
                            question: "Từ 'targeted' được phát âm với đuôi:",
                            options: ["/ɪd/", "/t/", "/d/"],
                            correct: 0,
                            explanation: "'Targeted' kết thúc bằng âm /t/, nên đuôi -ed phát âm là /ɪd/"
                        },
                        {
                            question: "Từ 'improved' được phát âm với đuôi:",
                            options: ["/ɪd/", "/t/", "/d/"],
                            correct: 2,
                            explanation: "'Improved' kết thúc bằng âm /v/ (hữu thanh), nên đuôi -ed phát âm là /d/"
                        }
                    ]
                },
                {
                    id: "m1-l4",
                    file: "m1-l4-word-linking.html",
                    title: "Word Linking & Connected Speech",
                    titleVi: "Nối âm & Nói liền mạch",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m1-l5",
                    file: "m1-l5-speaking.html",
                    title: "Ending Sounds Practice",
                    titleVi: "Luyện Âm Cuối",
                    type: "speaking",
                    duration: "15 min",
                    xp: 50
                }
            ]
        },
        {
            id: 2,
            month: 2,
            title: "Grammar Accuracy Focus",
            titleVi: "Ngữ Pháp Chính Xác",
            description: "Nắm vững mạo từ, giới từ, và collocations thường dùng trong business English",
            icon: "📝",
            color: "purple",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m2-l1",
                    file: "m2-l1-articles.html",
                    title: "Articles in Business Context",
                    titleVi: "Mạo từ trong Ngữ cảnh Kinh doanh",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m2-l2",
                    file: "m2-l2-articles-quiz.html",
                    title: "Articles Practice",
                    titleVi: "Luyện tập Mạo từ",
                    type: "quiz",
                    duration: "15 min",
                    xp: 40
                },
                {
                    id: "m2-l3",
                    file: "m2-l3-prepositions.html",
                    title: "Prepositions for Marketing",
                    titleVi: "Giới từ cho Marketing",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m2-l4",
                    file: "m2-l4-collocations.html",
                    title: "Business Collocations",
                    titleVi: "Collocations Kinh doanh",
                    type: "flashcard",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m2-l5",
                    file: "m2-l5-mistakes.html",
                    title: "Common Grammar Mistakes",
                    titleVi: "Lỗi Ngữ pháp Thường gặp",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                }
            ]
        },
        {
            id: 3,
            month: 3,
            title: "Office Communication",
            titleVi: "Giao tiếp Công sở",
            description: "Email chuyên nghiệp, tham gia meeting, và giao tiếp hàng ngày với đồng nghiệp",
            icon: "💼",
            color: "green",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m3-l1",
                    file: "m3-l1-email.html",
                    title: "Professional Email Writing",
                    titleVi: "Viết Email Chuyên nghiệp",
                    type: "reading",
                    duration: "25 min",
                    xp: 70
                },
                {
                    id: "m3-l2",
                    file: "m3-l2-email-templates.html",
                    title: "Email Templates & Phrases",
                    titleVi: "Mẫu Email & Cụm từ",
                    type: "flashcard",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m3-l3",
                    file: "m3-l3-meetings.html",
                    title: "Meeting Participation",
                    titleVi: "Tham gia Meeting",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m3-l4",
                    file: "m3-l4-speaking.html",
                    title: "Agreeing & Disagreeing Politely",
                    titleVi: "Đồng ý & Không đồng ý Lịch sự",
                    type: "speaking",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m3-l5",
                    file: "m3-l5-quiz.html",
                    title: "Office Communication Quiz",
                    titleVi: "Quiz Giao tiếp Công sở",
                    type: "quiz",
                    duration: "15 min",
                    xp: 40
                }
            ]
        },
        {
            id: 4,
            month: 4,
            title: "Presentation Skills",
            titleVi: "Kỹ năng Thuyết trình",
            description: "Cấu trúc bài thuyết trình, mở bài thu hút, và trình bày data hiệu quả",
            icon: "🎯",
            color: "orange",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m4-l1",
                    file: "m4-l1-structure.html",
                    title: "Presentation Structure",
                    titleVi: "Cấu trúc Thuyết trình",
                    type: "reading",
                    duration: "25 min",
                    xp: 70
                },
                {
                    id: "m4-l2",
                    file: "m4-l2-openings.html",
                    title: "Opening Hooks & Attention Grabbers",
                    titleVi: "Mở bài Thu hút",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m4-l3",
                    file: "m4-l3-phrases.html",
                    title: "Presentation Phrases",
                    titleVi: "Cụm từ Thuyết trình",
                    type: "flashcard",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m4-l4",
                    file: "m4-l4-data-viz.html",
                    title: "Data Visualization Language",
                    titleVi: "Ngôn ngữ Biểu đồ",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m4-l5",
                    file: "m4-l5-speaking.html",
                    title: "Practice Presentation",
                    titleVi: "Thực hành Thuyết trình",
                    type: "speaking",
                    duration: "20 min",
                    xp: 80
                }
            ]
        },
        {
            id: 5,
            month: 5,
            title: "Advanced Presentations",
            titleVi: "Thuyết trình Nâng cao",
            description: "Xử lý Q&A, storytelling, và các kỹ thuật thuyết trình chuyên nghiệp",
            icon: "🚀",
            color: "pink",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m5-l1",
                    file: "m5-l1-qa.html",
                    title: "Handling Q&A Sessions",
                    titleVi: "Xử lý Phiên Hỏi Đáp",
                    type: "reading",
                    duration: "25 min",
                    xp: 70
                },
                {
                    id: "m5-l2",
                    file: "m5-l2-difficult-questions.html",
                    title: "Dealing with Difficult Questions",
                    titleVi: "Ứng phó Câu hỏi Khó",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m5-l3",
                    file: "m5-l3-storytelling.html",
                    title: "Storytelling in Presentations",
                    titleVi: "Kể chuyện trong Thuyết trình",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m5-l4",
                    file: "m5-l4-power-techniques.html",
                    title: "Power Techniques",
                    titleVi: "Kỹ thuật Gây ấn tượng",
                    type: "flashcard",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m5-l5",
                    file: "m5-l5-full-practice.html",
                    title: "Full Presentation Practice",
                    titleVi: "Thực hành Toàn bộ",
                    type: "speaking",
                    duration: "30 min",
                    xp: 100
                }
            ]
        },
        {
            id: 6,
            month: 6,
            title: "Client Negotiation",
            titleVi: "Đàm phán với Khách hàng",
            description: "Giao tiếp với khách hàng quốc tế, đàm phán, và relationship building",
            icon: "🤝",
            color: "yellow",
            duration: "4 tuần",
            lessons: [
                {
                    id: "m6-l1",
                    file: "m6-l1-relationship.html",
                    title: "Client Relationship Language",
                    titleVi: "Ngôn ngữ Quan hệ Khách hàng",
                    type: "reading",
                    duration: "25 min",
                    xp: 70
                },
                {
                    id: "m6-l2",
                    file: "m6-l2-vocab.html",
                    title: "Negotiation Vocabulary",
                    titleVi: "Từ vựng Đàm phán",
                    type: "flashcard",
                    duration: "15 min",
                    xp: 50
                },
                {
                    id: "m6-l3",
                    file: "m6-l3-disagreement.html",
                    title: "Polite Disagreement & Counter-offers",
                    titleVi: "Phản đối Lịch sự & Đề xuất",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m6-l4",
                    file: "m6-l4-closing.html",
                    title: "Closing Deals",
                    titleVi: "Chốt Thỏa thuận",
                    type: "reading",
                    duration: "20 min",
                    xp: 60
                },
                {
                    id: "m6-l5",
                    file: "m6-l5-roleplay.html",
                    title: "Client Meeting Role-play",
                    titleVi: "Role-play Meeting Khách hàng",
                    type: "speaking",
                    duration: "30 min",
                    xp: 100
                }
            ]
        }
    ]
};

// Daily tips for learning
const dailyTips = [
    "💡 Mỗi ngày hãy viết ít nhất 1 email bằng tiếng Anh, dù chỉ là email cho chính mình!",
    "🎧 Nghe podcast marketing 15 phút/ngày trong lúc di chuyển",
    "🗣️ Nói to các từ mới 3 lần để nhớ lâu hơn",
    "📝 Ghi chú các cụm từ hay gặp trong meetings",
    "🎯 Đặt mục tiêu nhỏ: học 5 từ mới mỗi ngày",
    "🔄 Ôn lại flashcards cũ mỗi 3 ngày",
    "💪 Consistency is key! Học 15 phút mỗi ngày tốt hơn 2 tiếng mỗi tuần"
];

// Achievement badges
const achievements = [
    { id: "first_lesson", title: "First Step", icon: "🌟", description: "Hoàn thành bài học đầu tiên" },
    { id: "streak_7", title: "Week Warrior", icon: "🔥", description: "Streak 7 ngày liên tục" },
    { id: "streak_30", title: "Monthly Master", icon: "⚡", description: "Streak 30 ngày liên tục" },
    { id: "module_1", title: "Pronunciation Pro", icon: "🎙️", description: "Hoàn thành Module 1" },
    { id: "module_2", title: "Grammar Guru", icon: "📝", description: "Hoàn thành Module 2" },
    { id: "module_3", title: "Office Expert", icon: "💼", description: "Hoàn thành Module 3" },
    { id: "module_4", title: "Presenter", icon: "🎯", description: "Hoàn thành Module 4" },
    { id: "module_5", title: "Speaker", icon: "🚀", description: "Hoàn thành Module 5" },
    { id: "module_6", title: "Negotiator", icon: "🤝", description: "Hoàn thành Module 6" },
    { id: "all_quizzes", title: "Quiz Champion", icon: "🏆", description: "Hoàn thành tất cả quiz" },
    { id: "vocab_100", title: "Word Collector", icon: "📚", description: "Học 100 từ vựng" },
    { id: "complete_course", title: "Business English Pro", icon: "👑", description: "Hoàn thành toàn bộ khóa học" }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { courseData, dailyTips, achievements };
}
