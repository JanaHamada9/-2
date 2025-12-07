// دالة لتهيئة السمة لجميع الصفحات
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // تطبيق السمة المحفوظة
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        // تحديث الأيقونة
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        
        // إضافة مستمع الحدث
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            // تغيير السمة
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // تغيير الأيقونة
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        });
    }
}

// دالة لتهيئة القائمة المتنقلة لجميع الصفحات
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

// تهيئة عامة لجميع الصفحات
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة السمة والقائمة المتنقلة
    initTheme();
    initMobileMenu();
});

// بيانات الكورسات
const courses = [
{
    id: "course-1",
    title: "التحول الرقمي في التدريس",
    level: "متقدم",
    img: "https://picsum.photos/400/300?random=1",
    videosCount: 13, 
    duration: "6 ساعات",
    modules: [
        { 
            id: "pre-exam", 
            title: "الامتحان القبلي", 
            videos: [
                { 
                    id: "pre-exam1", 
                    title: "اختبار تقييم المستوى - التحول الرقمي في التدريس", 
                    desc: "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية بمفاهيم وأدوات التحول الرقمي في التعليم قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "", // فارغ لأنها امتحان
                    duration: "15 دقيقة",
                    isExam: true,
                    isPreExam: true, // إضافة خاصية لتحديد أنه امتحان قبلي
                    examData: {
                        title: "الامتحان القبلي - التحول الرقمي في التدريس",
                        description: "اختبر معرفتك الحالية بمفاهيم وأدوات التحول الرقمي في التعليم. هذا الامتحان القبلي سيساعد في تحديد نقاط القوة والضعف قبل بدء الكورس.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "أي مما يلي يُعد هدفًا رئيسيًا للتحول الرقمي في التعليم؟",
                                options: [
                                    "أ) زيادة زمن الحصة",
                                    "ب) تحسين استخدام الورقيات",
                                    "ج) تعزيز التعلم التفاعلي",
                                    "د) الاعتماد الكلي على الشرح النظري"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "أي من الأدوات التالية مخصّصة لإدارة الفصول الرقمية؟",
                                options: [
                                    "أ) Canva",
                                    "ب) Google Classroom",
                                    "ج) Nearpod",
                                    "د) Genially"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "برنامج Microsoft Teams يُستخدم أساسًا في:",
                                options: [
                                    "أ) إنشاء الفيديوهات",
                                    "ب) إدارة المحادثات الصفّية والمهام",
                                    "ج) تصميم الألعاب",
                                    "د) إعداد الجداول"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "Jamboard يُستخدم في:",
                                options: [
                                    "أ) تصميم عروض تقديمية",
                                    "ب) إنشاء لوحات تفكير تفاعلية",
                                    "ج) تحرير الفيديو",
                                    "د) إنشاء اختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "من أهم مميزات الصف الرقمي:",
                                options: [
                                    "أ) غياب التواصل",
                                    "ب) سهولة توزيع المهام",
                                    "ج) الاعتماد على الكتب الورقية فقط",
                                    "د) عدم وجود تقويم"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "Kahoot أداة تُستخدم في:",
                                options: [
                                    "أ) المحتوى الطويل",
                                    "ب) الأنشطة الفردية فقط",
                                    "ج) التقييم المرح",
                                    "د) رفع الواجبات"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "أي مما يلي مثال على تغذية راجعة رقمية؟",
                                options: [
                                    "أ) قراءة الدرس فقط",
                                    "ب) تقييم ورقي",
                                    "ج) تعليق مباشر على إجابة الطالب",
                                    "د) كتابة تقرير مطول"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "Padlet يساعد المعلم في:",
                                options: [
                                    "أ) إنشاء مسابقات فقط",
                                    "ب) جمع أفكار الطلاب",
                                    "ج) تحرير مقاطع الفيديو",
                                    "د) تصميم الاختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "إحدى فوائد التحول الرقمي:",
                                options: [
                                    "أ) زيادة صعوبة التواصل",
                                    "ب) الحد من التفاعل",
                                    "ج) تمكين التعلم الذاتي",
                                    "د) إلغاء الدور الإشرافي للمعلم"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الاختبارات الإلكترونية تتيح:",
                                options: [
                                    "أ) عدم تصحيح الإجابات",
                                    "ب) تحليل النتائج",
                                    "ج) غياب التقارير",
                                    "د) صعوبة التعامل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14,
                        noCertificate: true // إضافة علامة أن هذا الامتحان لا يحتوي على شهادة
                    }
                }
            ]
        },
        { 
            id: "m1", 
            title: "مقدمة وأساسيات", 
            videos: [
                { 
                    id: "v1", 
                    title: "مقدمة الكورس", 
                    desc: "يهدف هذا البرنامج إلى تمكين معلمي المرحلة الثانوية من استخدام أدوات التكنولوجيا الرقمية في تصميم الدروس، وتفعيل المشاركة الطلابية، وتحسين جودة التعليم داخل الفصول المعاصرة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v2", 
                    title: "الأهداف العامة", 
                    desc: "يستعرض هذا الفيديو الأهداف العامة للكورس: إكساب المعلمين مهارات دمج التكنولوجيا، تطوير قدرة المعلمين على بناء أنشطة تفاعلية، وتحسين إدارة الصف الرقمي والتواصل مع الطلاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m2", 
            title: "المحتوى التفصيلي", 
            videos: [
                { 
                    id: "v3", 
                    title: "الجلسة الأولى: مفهوم التحول الرقمي ودوره في التعليم", 
                    desc: "تعريف التحول الرقمي ومكونات الصف الرقمي مثل: أجهزة للطلاب، شاشة ذكية، أدوات تقييم رقمية، محتوى رقمي تفاعلي. ومتطلبات المعلم العصري مثل: مهارات التكنولوجيا الأساسية، المرونة في استخدام طرق تدريس حديثة، التعليم المستمر.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v4", 
                    title: "الجلسة الثانية: Google Workspace / Microsoft 365", 
                    desc: "تعلم استخدام Teams: إنشاء صف، إضافة الطلاب، إرسال المهام، الواجبات، التقييم، والتغذية الراجعة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v5", 
                    title: "الجلسة الثالثة: تصميم المحتوى التفاعلي باستخدام Nearpod", 
                    desc: "تصميم أنشطة باستخدام Nearpod: خطوات التسجيل، إنشاء درس تفاعلي من الصفر، استخدام القوالب الجاهزة، تضمين الأنشطة التفاعلية، ورفع المحتوى وشرحه للطلاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v6", 
                    title: "الجلسة الرابعة: التعاون الرقمي باستخدام Padlet", 
                    desc: "إنشاء محتوى تعاوني باستخدام Padlet: التسجيل، إنشاء أول Padlet، اختيار القالب المناسب، تخصيص الإعدادات، إضافة المحتوى بأنواعه المختلفة، وتصميم لوحات التفكير مع الطلاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v7", 
                    title: "الجلسة الخامسة: محاكاة درس رقمي كامل", 
                    desc: "تقديم نموذج درس كامل، تقييم المشاركات، وخطة تطوير لكل معلم.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m3", 
            title: "نواتج التعلم", 
            videos: [
                { 
                    id: "v8", 
                    title: "نواتج التعلم النهائية", 
                    desc: "يشرح هذا الفيديو النواتج المتوقعة من الكورس: درس رقمي كامل (خطة، محتوى، نشاط، تقييم)، إنشاء بنك أسئلة إلكتروني، وتنفيذ نشاط تفاعلي أمام المجموعة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m4", 
            title: "الامتحان النهائي", 
            videos: [
                { 
                    id: "exam1", 
                    title: "اختبار التحول الرقمي في التدريس", 
                    desc: "اختبر معرفتك في مفاهيم وأدوات التحول الرقمي في التعليم. هذا الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "", // فارغ لأنها امتحان
                    duration: "15 دقيقة",
                    isExam: true,
                    examData: {
                        title: "اختبار التحول الرقمي في التدريس",
                        description: "اختبر فهمك لمفاهيم وأدوات التحول الرقمي في التعليم. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "أي مما يلي يُعد هدفًا رئيسيًا للتحول الرقمي في التعليم؟",
                                options: [
                                    "أ) زيادة زمن الحصة",
                                    "ب) تحسين استخدام الورقيات",
                                    "ج) تعزيز التعلم التفاعلي",
                                    "د) الاعتماد الكلي على الشرح النظري"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "أي من الأدوات التالية مخصّصة لإدارة الفصول الرقمية؟",
                                options: [
                                    "أ) Canva",
                                    "ب) Google Classroom",
                                    "ج) Nearpod",
                                    "د) Genially"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "برنامج Microsoft Teams يُستخدم أساسًا في:",
                                options: [
                                    "أ) إنشاء الفيديوهات",
                                    "ب) إدارة المحادثات الصفّية والمهام",
                                    "ج) تصميم الألعاب",
                                    "د) إعداد الجداول"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "Jamboard يُستخدم في:",
                                options: [
                                    "أ) تصميم عروض تقديمية",
                                    "ب) إنشاء لوحات تفكير تفاعلية",
                                    "ج) تحرير الفيديو",
                                    "د) إنشاء اختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "من أهم مميزات الصف الرقمي:",
                                options: [
                                    "أ) غياب التواصل",
                                    "ب) سهولة توزيع المهام",
                                    "ج) الاعتماد على الكتب الورقية فقط",
                                    "د) عدم وجود تقويم"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "Kahoot أداة تُستخدم في:",
                                options: [
                                    "أ) المحتوى الطويل",
                                    "ب) الأنشطة الفردية فقط",
                                    "ج) التقييم المرح",
                                    "د) رفع الواجبات"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "أي مما يلي مثال على تغذية راجعة رقمية؟",
                                options: [
                                    "أ) قراءة الدرس فقط",
                                    "ب) تقييم ورقي",
                                    "ج) تعليق مباشر على إجابة الطالب",
                                    "د) كتابة تقرير مطول"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "Padlet يساعد المعلم في:",
                                options: [
                                    "أ) إنشاء مسابقات فقط",
                                    "ب) جمع أفكار الطلاب",
                                    "ج) تحرير مقاطع الفيديو",
                                    "د) تصميم الاختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "إحدى فوائد التحول الرقمي:",
                                options: [
                                    "أ) زيادة صعوبة التواصل",
                                    "ب) الحد من التفاعل",
                                    "ج) تمكين التعلم الذاتي",
                                    "د) إلغاء الدور الإشرافي للمعلم"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الاختبارات الإلكترونية تتيح:",
                                options: [
                                    "أ) عدم تصحيح الإجابات",
                                    "ب) تحليل النتائج",
                                    "ج) غياب التقارير",
                                    "د) صعوبة التعامل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14
                    }
                }
            ]
        }
    ]
},
{
    id: "course-2",
    title: "التلعيب في التعليم",
    level: "متوسط",
    img: "https://picsum.photos/400/300?random=2",
    videosCount: 10, // غيرت من 9 إلى 10 ليشمل الامتحان القبلي
    duration: "4 ساعات",
    modules: [
        { 
            id: "pre-exam", 
            title: "الامتحان القبلي", 
            videos: [
                { 
                    id: "pre-exam1", 
                    title: "اختبار تقييم المستوى - التلعيب في التعليم", 
                    desc: "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية بمفاهيم وأدوات التلعيب في التعليم قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "", // فارغ لأنها امتحان
                    duration: "15 دقيقة",
                    isExam: true,
                    isPreExam: true,
                    examData: {
                        title: "الامتحان القبلي - التلعيب في التعليم",
                        description: "اختبر معرفتك الحالية بمفاهيم وأدوات التلعيب في التعليم. هذا الامتحان القبلي سيساعد في تحديد نقاط القوة والضعف قبل بدء الكورس.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "الهدف الأساسي من التلعيب هو:",
                                options: [
                                    "أ) زيادة وقت الشرح",
                                    "ب) تحفيز الطلاب عبر آليات اللعب",
                                    "ج) إلغاء الاختبارات",
                                    "د) استخدام الرسوم فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "النقاط والشارات تُسمى:",
                                options: [
                                    "أ) أدوات ترفيه",
                                    "ب) آليات لعب",
                                    "ج) محتوى نظري",
                                    "د) تقويم ورقي"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "Genially تُستخدم في:",
                                options: [
                                    "أ) تحرير صورة فقط",
                                    "ب) تصميم محتوى تلعيبي",
                                    "ج) رفع خطط الدروس",
                                    "د) تصميم المستندات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من أنواع اللاعبين:",
                                options: [
                                    "أ) المعلِّق والكاتب",
                                    "ب) الباحث والمخطط",
                                    "ج) المُنجز والمستكشف",
                                    "د) المراقب والمُدوّن"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "التلعيب يعتمد على:",
                                options: [
                                    "أ) الحظ",
                                    "ب) العقاب فقط",
                                    "ج) التحفيز الإيجابي",
                                    "د) إلغاء الأنشطة"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "Classcraft مثال على:",
                                options: [
                                    "أ) منصة ألعاب تعليمية",
                                    "ب) منصة تصميم جداول",
                                    "ج) منصة اختبارات ورقية",
                                    "د) منصة رسومية"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "لوحات الصدارة تساعد في:",
                                options: [
                                    "أ) الحد من التفاعل",
                                    "ب) قتل الدافعية",
                                    "ج) تعزيز روح المنافسة",
                                    "د) إلغاء المتابعة"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "من أهم أسس التلعيب:",
                                options: [
                                    "أ) تكرار المعلومات دون تغيير",
                                    "ب) التفاعل والمنافسة",
                                    "ج) الحفظ الطويل",
                                    "د) الاعتماد على السرد فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "عنصر 'التحدي' في التلعيب يعني:",
                                options: [
                                    "أ) منع الطالب من المشاركة",
                                    "ب) زيادة صعوبة المحتوى بشكل مفرط",
                                    "ج) وضع مهام تحتاج تفكير",
                                    "د) تجاهل الفروق الفردية"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "اللعبة التعليمية الجيدة يجب أن تحتوي على:",
                                options: [
                                    "أ) هدف واضح",
                                    "ب) صور كثيرة بلا معنى",
                                    "ج) مهام غير مترابطة",
                                    "د) غياب القواعد"
                                ],
                                correctAnswer: 0,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14,
                        noCertificate: true
                    }
                }
            ]
        },
        { 
            id: "m1", 
            title: "مقدمة الكورس", 
            videos: [
                { 
                    id: "v1", 
                    title: "مقدمة الكورس", 
                    desc: "يركّز البرنامج على تدريب المعلمين على تحويل الدروس التقليدية إلى تجارب لعب ممتعة تحفز الطلاب على التفاعل.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v2", 
                    title: "الأهداف العامة", 
                    desc: "إكساب المعلمين مهارات تصميم الألعاب التعليمية، فهم نظريات التحفيز ونفسية المتعلم.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m2", 
            title: "المحتوى التفصيلي", 
            videos: [
                { 
                    id: "v3", 
                    title: "الجلسة الأولى: مقدمة في Gamification", 
                    desc: "عناصر اللعبة مثل: التحديات والأهداف، القواعد والقيود، التفاعل والتأثير، التغذية الراجعة. نماذج الناشطين الأربعة: المحقق، المستكشف، الاجتماعي، المنافس. القصص والسرد: السياق القصصي، الشخصيات، العناصر السردية. المنافسة والتعاون: منافسة فردية، منافسة جماعية، تعاون ثنائي، مجموعات صغيرة، مجموعات كبيرة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v4", 
                    title: "الجلسة الثانية: بناء نظام التحفيز", 
                    desc: "النقاط، المستويات، الشارات، المكافآت، التحديات، لوحات الصدارة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v5", 
                    title: "الجلسة الثالثة: إنشاء لعبة على Genially", 
                    desc: "إنشاء حساب: الذهاب إلى genially.com، التسجيل باستخدام Google أو البريد الإلكتروني، اختيار 'As a teacher'. واجهة المستخدم: لوحة التحكم، زر الإنشاء '+ New genially'، القوالب الجاهزة. أنواع الألعاب: ألعاب المسابقات، ألعاب التفاعل، ألعاب المغامرة. خطوات إنشاء أول لعبة: اختيار القالب، البحث عن 'Game' أو 'Quiz'، اختيار من القوالب (Interactive image, Quiz, Presentation, Video presentation). تخصيص التصميم: تعديل الخلفية، إضافة النص. إضافة العناصر التفاعلية: الأزرار، الأشكال، الأيقونات، الرسوم البيانية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m3", 
            title: "نواتج التعلم", 
            videos: [
                { 
                    id: "v6", 
                    title: "نواتج التعلم النهائية", 
                    desc: "لعبة تعليمية واحدة كاملة، سيناريو تلعيب لدرس، مسار تحفيزي للطلاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m4", 
            title: "الامتحان النهائي", 
            videos: [
                { 
                    id: "exam1", 
                    title: "اختبار التلعيب في التعليم", 
                    desc: "اختبر معرفتك في مفاهيم وأدوات التلعيب في التعليم. هذا الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "", // فارغ لأنها امتحان
                    duration: "15 دقيقة",
                    isExam: true,
                    examData: {
                        title: "اختبار التلعيب في التعليم",
                        description: "اختبر فهمك لمفاهيم وأدوات التلعيب في التعليم. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "الهدف الأساسي من التلعيب هو:",
                                options: [
                                    "أ) زيادة وقت الشرح",
                                    "ب) تحفيز الطلاب عبر آليات اللعب",
                                    "ج) إلغاء الاختبارات",
                                    "د) استخدام الرسوم فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "النقاط والشارات تُسمى:",
                                options: [
                                    "أ) أدوات ترفيه",
                                    "ب) آليات لعب",
                                    "ج) محتوى نظري",
                                    "د) تقويم ورقي"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "Genially تُستخدم في:",
                                options: [
                                    "أ) تحرير صورة فقط",
                                    "ب) تصميم محتوى تلعيبي",
                                    "ج) رفع خطط الدروس",
                                    "د) تصميم المستندات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من أنواع اللاعبين:",
                                options: [
                                    "أ) المعلِّق والكاتب",
                                    "ب) الباحث والمخطط",
                                    "ج) المُنجز والمستكشف",
                                    "د) المراقب والمُدوّن"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "التلعيب يعتمد على:",
                                options: [
                                    "أ) الحظ",
                                    "ب) العقاب فقط",
                                    "ج) التحفيز الإيجابي",
                                    "د) إلغاء الأنشطة"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "Classcraft مثال على:",
                                options: [
                                    "أ) منصة ألعاب تعليمية",
                                    "ب) منصة تصميم جداول",
                                    "ج) منصة اختبارات ورقية",
                                    "د) منصة رسومية"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "لوحات الصدارة تساعد في:",
                                options: [
                                    "أ) الحد من التفاعل",
                                    "ب) قتل الدافعية",
                                    "ج) تعزيز روح المنافسة",
                                    "د) إلغاء المتابعة"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "من أهم أسس التلعيب:",
                                options: [
                                    "أ) تكرار المعلومات دون تغيير",
                                    "ب) التفاعل والمنافسة",
                                    "ج) الحفظ الطويل",
                                    "د) الاعتماد على السرد فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "عنصر 'التحدي' في التلعيب يعني:",
                                options: [
                                    "أ) منع الطالب من المشاركة",
                                    "ب) زيادة صعوبة المحتوى بشكل مفرط",
                                    "ج) وضع مهام تحتاج تفكير",
                                    "د) تجاهل الفروق الفردية"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "اللعبة التعليمية الجيدة يجب أن تحتوي على:",
                                options: [
                                    "أ) هدف واضح",
                                    "ب) صور كثيرة بلا معنى",
                                    "ج) مهام غير مترابطة",
                                    "د) غياب القواعد"
                                ],
                                correctAnswer: 0,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14
                    }
                }
            ]
        }
    ]
},    
{
    id: "course-3",
    title: "الذكاء الاصطناعي للمعلم",
    level: "مبتدئ",
    img: "https://picsum.photos/400/300?random=3",
    videosCount: 12, // غيرت من 11 إلى 12
    duration: "5 ساعات",
    modules: [
        { 
            id: "pre-exam", 
            title: "الامتحان القبلي", 
            videos: [
                { 
                    id: "pre-exam1", 
                    title: "اختبار تقييم المستوى - الذكاء الاصطناعي للمعلم", 
                    desc: "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية باستخدام أدوات الذكاء الاصطناعي في التعليم قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    isPreExam: true,
                    examData: {
                        title: "الامتحان القبلي - الذكاء الاصطناعي للمعلم",
                        description: "اختبر معرفتك الحالية باستخدام أدوات وتطبيقات الذكاء الاصطناعي في التعليم. هذا الامتحان القبلي سيساعد في تحديد نقاط القوة والضعف قبل بدء الكورس.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "أداة ChatGPT تُستخدم في:",
                                options: [
                                    "أ) التحليل الكيميائي",
                                    "ب) إنتاج خطط الدروس",
                                    "ج) تحرير الصوت",
                                    "د) تصميم الرسوم"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "من فوائد الذكاء الاصطناعي:",
                                options: [
                                    "أ) زيادة العبء على المعلم",
                                    "ب) تسريع إنتاج المحتوى",
                                    "ج) إلغاء دور المعلم",
                                    "د) جعل المحتوى معقّدًا"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "البرومبت الجيد يجب أن يكون:",
                                options: [
                                    "أ) قصير وغامض",
                                    "ب) طويل بلا سياق",
                                    "ج) واضح ومحدد",
                                    "د) بلا أي تفاصيل"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "Copilot يُستخدم في:",
                                options: [
                                    "أ) رسم الخرائط",
                                    "ب) كتابة نصوص تلقائية",
                                    "ج) تحرير فيديو",
                                    "د) إعداد الجداول"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "يمكن للذكاء الاصطناعي:",
                                options: [
                                    "أ) إعداد اختبارات",
                                    "ب) إعطاء درجات حقيقية",
                                    "ج) تدريس الحصة مكان المعلم",
                                    "د) منع الطلاب من الدراسة"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "ElevenLabs تُستخدم في:",
                                options: [
                                    "أ) الصور",
                                    "ب) التعليم الصوتي",
                                    "ج) الاختبارات",
                                    "د) التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "من أدوات توليد الصور:",
                                options: [
                                    "أ) Canva",
                                    "ب) CapCut",
                                    "ج) Stable Diffusion",
                                    "د) Nearpod"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "من استخدامات AI في التقويم:",
                                options: [
                                    "أ) منع التصحيح",
                                    "ب) تحليل إجابات الطلاب",
                                    "ج) إلغاء الواجبات",
                                    "د) حذف التقرير"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "Gamma أداة لإنتاج:",
                                options: [
                                    "أ) الدروس العادية",
                                    "ب) عروض تفاعلية",
                                    "ج) جداول ورقية",
                                    "د) ملفات صوتية"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الذكاء الاصطناعي يساعد في:",
                                options: [
                                    "أ) زيادة الوقت الضائع",
                                    "ب) زيادة جودة المحتوى",
                                    "ج) تقليل الإبداع",
                                    "د) تعقيد العمل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14,
                        noCertificate: true
                    }
                }
            ]
        },
        { 
            id: "m1", 
            title: "مقدمة الكورس", 
            videos: [
                { 
                    id: "v1", 
                    title: "مقدمة الكورس", 
                    desc: "يوفر التدريب خبرة عملية في استخدام أدوات الذكاء الاصطناعي لتسريع إعداد الدروس وتحسين جودة التقويم.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v2", 
                    title: "الأهداف العامة", 
                    desc: "تمكين المعلمين من استخدام الذكاء الاصطناعي بفعالية، وتحسين عمليات التخطيط والإنتاج والتقويم.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m2", 
            title: "المحتوى التفصيلي", 
            videos: [
                { 
                    id: "v3", 
                    title: "الجلسة الأولى: أساسيات الذكاء الاصطناعي للمعلم", 
                    desc: "مفاهيم الذكاء الاصطناعي: التعلم الآلي، التعلم العميق، الرؤية الحاسوبية. استخدامات الذكاء الاصطناعي في التدريس: التخطيط والتحضير للدروس، التقييم والتغذية الراجعة، التخصيص والتعلم المخصص، إدارة الفصل والوقت.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v4", 
                    title: "الجلسة الثانية: كتابة prompt احترافي", 
                    desc: "نماذج prompt جاهزة: التخطيط للدروس، إنشاء أنشطة تعليمية، تصميم تقييمات، توليد محتوى كبير بدقة عالية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v5", 
                    title: "الجلسة الثالثة: إنتاج خطط الدروس والأنشطة", 
                    desc: "إنتاج خطط الدروس، إنتاج عروض تقديمية، إنتاج أوراق عمل.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v6", 
                    title: "الجلسة الرابعة: توليد الوسائط", 
                    desc: "توليد صور تعليمية، فيديوهات قصيرة، إنفوجرافيك، الوسائط التفاعلية، الوسائط القصصية والدرامية، الوسائط اليدوية والحرفية، الوسائط الرقمية المتقدمة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v7", 
                    title: "الجلسة الخامسة: التقويم باستخدام AI", 
                    desc: "تحليل الإجابات، بناء اختبارات، تصحيح آلي، دمج التقويم في العملية التعليمية، التخطيط للتقويم الذكي، تقييم المهارات المستقبلية، التقييم المستمر والتكويني.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v8", 
                    title: "الجلسة السادسة: مشروع نهائي", 
                    desc: "إنتاج ملف دروس + اختبارات + محتوى مرئي، تطبيق عملي شامل، تقييم المشروع النهائي.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m3", 
            title: "نواتج التعلم", 
            videos: [
                { 
                    id: "v9", 
                    title: "نواتج التعلم النهائية", 
                    desc: "ملف كامل للدروس المنتجة، بنك أسئلة، تقرير تحليلي عن أداء الطلاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m4", 
            title: "الامتحان النهائي", 
            videos: [
                { 
                    id: "exam1", 
                    title: "اختبار الذكاء الاصطناعي للمعلم", 
                    desc: "اختبر معرفتك في استخدام أدوات الذكاء الاصطناعي في التعليم. هذا الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    examData: {
                        title: "اختبار الذكاء الاصطناعي للمعلم",
                        description: "اختبر فهمك لأدوات وتطبيقات الذكاء الاصطناعي في التعليم. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "أداة ChatGPT تُستخدم في:",
                                options: [
                                    "أ) التحليل الكيميائي",
                                    "ب) إنتاج خطط الدروس",
                                    "ج) تحرير الصوت",
                                    "د) تصميم الرسوم"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "من فوائد الذكاء الاصطناعي:",
                                options: [
                                    "أ) زيادة العبء على المعلم",
                                    "ب) تسريع إنتاج المحتوى",
                                    "ج) إلغاء دور المعلم",
                                    "د) جعل المحتوى معقّدًا"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "البرومبت الجيد يجب أن يكون:",
                                options: [
                                    "أ) قصير وغامض",
                                    "ب) طويل بلا سياق",
                                    "ج) واضح ومحدد",
                                    "د) بلا أي تفاصيل"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "Copilot يُستخدم في:",
                                options: [
                                    "أ) رسم الخرائط",
                                    "ب) كتابة نصوص تلقائية",
                                    "ج) تحرير فيديو",
                                    "د) إعداد الجداول"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "يمكن للذكاء الاصطناعي:",
                                options: [
                                    "أ) إعداد اختبارات",
                                    "ب) إعطاء درجات حقيقية",
                                    "ج) تدريس الحصة مكان المعلم",
                                    "د) منع الطلاب من الدراسة"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "ElevenLabs تُستخدم في:",
                                options: [
                                    "أ) الصور",
                                    "ب) التعليم الصوتي",
                                    "ج) الاختبارات",
                                    "د) التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "من أدوات توليد الصور:",
                                options: [
                                    "أ) Canva",
                                    "ب) CapCut",
                                    "ج) Stable Diffusion",
                                    "د) Nearpod"
                                ],
                                correctAnswer: 2,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "من استخدامات AI في التقويم:",
                                options: [
                                    "أ) منع التصحيح",
                                    "ب) تحليل إجابات الطلاب",
                                    "ج) إلغاء الواجبات",
                                    "د) حذف التقرير"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "Gamma أداة لإنتاج:",
                                options: [
                                    "أ) الدروس العادية",
                                    "ب) عروض تفاعلية",
                                    "ج) جداول ورقية",
                                    "د) ملفات صوتية"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الذكاء الاصطناعي يساعد في:",
                                options: [
                                    "أ) زيادة الوقت الضائع",
                                    "ب) زيادة جودة المحتوى",
                                    "ج) تقليل الإبداع",
                                    "د) تعقيد العمل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14
                    }
                }
            ]
        }
    ]
},
{
    id: "course-4",
    title: "إدارة بيئات التعلم الشخصية",
    level: "متوسط",
    img: "https://picsum.photos/400/300?random=4",
    videosCount: 9, // غيرت من 8 إلى 9
    duration: "3.5 ساعات",
    modules: [
        { 
            id: "pre-exam", 
            title: "الامتحان القبلي", 
            videos: [
                { 
                    id: "pre-exam1", 
                    title: "اختبار تقييم المستوى - بيئات التعلم الشخصية", 
                    desc: "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية بمفاهيم وأدوات بيئات التعلم الشخصية قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    isPreExam: true,
                    examData: {
                        title: "الامتحان القبلي - بيئات التعلم الشخصية (PLE)",
                        description: "اختبر معرفتك الحالية بمفاهيم وأدوات بيئات التعلم الشخصية. هذا الامتحان القبلي سيساعد في تحديد نقاط القوة والضعف قبل بدء الكورس.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "المقصود ببيئة التعلم الشخصية PLE هو:",
                                options: [
                                    "أ) غرفة صف تقليدية",
                                    "ب) أدوات ومنصات ينشئ بها المتعلم مساره الخاص",
                                    "ج) نظام للعقاب",
                                    "د) منهج ثابت لا يتغير"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "من أدوات بناء بيئة تعلم شخصية:",
                                options: [
                                    "أ) Photoshop",
                                    "ب) Wakelet",
                                    "ج) CapCut",
                                    "د) InShot"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "استخدام Google Sites في PLE يساعد في:",
                                options: [
                                    "أ) تحرير فيديو",
                                    "ب) تصميم موقع تعلّم شخصي",
                                    "ج) إنشاء ألعاب",
                                    "د) تصميم خرائط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من خصائص PLE:",
                                options: [
                                    "أ) تجبر جميع الطلاب على نفس المسار",
                                    "ب) تعتمد على الفروق الفردية",
                                    "ج) تعتمد على الحفظ فقط",
                                    "د) لا تعتمد على أدوات رقمية"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "مجتمعات التعلم الرقمية تساعد في:",
                                options: [
                                    "أ) العزلة الأكاديمية",
                                    "ب) تبادل الخبرات",
                                    "ج) الحد من التواصل",
                                    "د) تقليل التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "منصة Discord تُستخدم في:",
                                options: [
                                    "أ) تحرير الصوت",
                                    "ب) بناء مجموعات تواصل تعليمي",
                                    "ج) تصميم جداول الدروس",
                                    "د) تصحيح الواجبات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "من أهم عناصر بناء PLE فعّالة:",
                                options: [
                                    "أ) أهداف واضحة",
                                    "ب) أدوات كثيرة بلا تنظيم",
                                    "ج) محتوى عشوائي",
                                    "د) غياب التغذية الراجعة"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "Edmodo منصة تُستخدم لـ:",
                                options: [
                                    "أ) إنشاء صفحات ويب",
                                    "ب) التواصل بين المعلم والطلاب",
                                    "ج) المونتاج",
                                    "د) إنتاج إنفوجرافيك"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "أداة Symbaloo تُستخدم في:",
                                options: [
                                    "أ) تجميع الروابط وتنظيم مصادر التعلم",
                                    "ب) تصوير فيديو",
                                    "ج) تصميم ألعاب",
                                    "د) كتابة مقالات"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "متابعة تقدم الطالب في PLE تتم عبر:",
                                options: [
                                    "أ) التخمين",
                                    "ب) أدوات التتبع الرقمية",
                                    "ج) عدم تسجيل أي بيانات",
                                    "د) قياس واحد فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14,
                        noCertificate: true
                    }
                }
            ]
        },
        { 
            id: "m1", 
            title: "مقدمة الكورس", 
            videos: [
                { 
                    id: "v1", 
                    title: "مقدمة الكورس", 
                    desc: "يركّز البرنامج على تدريب المعلم على بناء بيئة تعلم شخصية لكل طالب باستخدام أدوات رقمية",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v2", 
                    title: "الأهداف العامة", 
                    desc: "تعريف بيئات التعلم الشخصية: هي أنظمة رقمية مخصصة تمكن المتعلمين من إدارة وتنظيم عملية تعلمهم الذاتي باستخدام مجموعة من الأدوات والموارد والخدمات الرقمية المناسبة لاحتياجاتهم وأهدافهم الفردية. تمكين المعلمين من إنشاء مسارات تعلم فردية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m2", 
            title: "المحتوى التفصيلي", 
            videos: [
                { 
                    id: "v3", 
                    title: "الجلسة الأولى: مفهوم PLE وفائدته", 
                    desc: "مفهوم PLE: هي مساحة تعلم رقمية شخصية يديرها الطالب الثانوي بنفسه، يجمع فيها كل ما يحتاجه لتحقيق أهدافه التعليمية. أهمية التخصيص في العملية التعليمية: معالجة الفروق الفردية، زيادة الدافعية والانخراط، تحسين نتائج التعلم، إعداد الطلاب لمستقبلهم، تعزيز المسؤولية الذاتية. مكونات بيئة التعلم الشخصية: الأدوات والتطبيقات الرقمية، الموارد والمحتوى التعليمي، الشبكات والمجتمعات.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v4", 
                    title: "الجلسة الثانية: أدوات بناء PLE", 
                    desc: "أدوات بناء بيئات التعلم الشخصية: Wakelet للتجميع السريع، Symbaloo لتنظيم الروابط، Google Sites للعرض المتكامل. مقارنة بين الأدوات المختلفة، واختيار الأداة المناسبة لكل طالب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v5", 
                    title: "الجلسة الثالثة: بناء مجتمعات التعلم", 
                    desc: "أدوات بناء مجتمعات التعلم: Teams للمؤسسات التعليمية، Discord للمجتمعات غير الرسمية، Edmodo للفصول الدراسية. إدارة المجتمعات الرقمية، وتشجيع التفاعل والتعاون.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v6", 
                    title: "الجلسة الرابعة: متابعة التقدم", 
                    desc: "أدوات التتبع: Google Classroom لتتبع الواجبات والدرجات، Edmodo لمتابعة المشاركة والتقدم، Moodle لتقارير تفصيلية عن الأداء، Trello لتتبع تقدم المهام والمشاريع، Asana لمتابعة الجدول الزمني والإنجازات، Google Analytics لتتبع سلوك التعلم، My Study Life لجدولة المهام والامتحانات. تحليل بيانات التقدم، وتعديل المسارات بناءً على النتائج.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v7", 
                    title: "الجلسة الخامسة: تصميم PLE كامل", 
                    desc: "تصميم بيئة تعلم شخصية متكاملة، دمج الأدوات والمنصات، تقييم فعالية البيئة المصممة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m3", 
            title: "نواتج التعلم", 
            videos: [
                { 
                    id: "v8", 
                    title: "نواتج التعلم النهائية", 
                    desc: "ملف تعلم شخصي متكامل، خطة متابعة تقدم فردية، تصميم بيئة تعلم مخصصة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m4", 
            title: "الاختبار النهائي", 
            videos: [
                { 
                    id: "v9", 
                    title: "اختبار تقييمي - بيئات التعلم الشخصية", 
                    desc: "اختبر معرفتك في مفاهيم وأدوات بيئات التعلم الشخصية",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    examData: {
                        title: "اختبار بيئة التعلم الشخصية (PLE)",
                        description: "اختبر فهمك لمفاهيم وأدوات بيئات التعلم الشخصية",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "المقصود ببيئة التعلم الشخصية PLE هو:",
                                options: [
                                    "أ) غرفة صف تقليدية",
                                    "ب) أدوات ومنصات ينشئ بها المتعلم مساره الخاص",
                                    "ج) نظام للعقاب",
                                    "د) منهج ثابت لا يتغير"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "من أدوات بناء بيئة تعلم شخصية:",
                                options: [
                                    "أ) Photoshop",
                                    "ب) Wakelet",
                                    "ج) CapCut",
                                    "د) InShot"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "استخدام Google Sites في PLE يساعد في:",
                                options: [
                                    "أ) تحرير فيديو",
                                    "ب) تصميم موقع تعلّم شخصي",
                                    "ج) إنشاء ألعاب",
                                    "د) تصميم خرائط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من خصائص PLE:",
                                options: [
                                    "أ) تجبر جميع الطلاب على نفس المسار",
                                    "ب) تعتمد على الفروق الفردية",
                                    "ج) تعتمد على الحفظ فقط",
                                    "د) لا تعتمد على أدوات رقمية"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "مجتمعات التعلم الرقمية تساعد في:",
                                options: [
                                    "أ) العزلة الأكاديمية",
                                    "ب) تبادل الخبرات",
                                    "ج) الحد من التواصل",
                                    "د) تقليل التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "منصة Discord تُستخدم في:",
                                options: [
                                    "أ) تحرير الصوت",
                                    "ب) بناء مجموعات تواصل تعليمي",
                                    "ج) تصميم جداول الدروس",
                                    "د) تصحيح الواجبات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "من أهم عناصر بناء PLE فعّالة:",
                                options: [
                                    "أ) أهداف واضحة",
                                    "ب) أدوات كثيرة بلا تنظيم",
                                    "ج) محتوى عشوائي",
                                    "د) غياب التغذية الراجعة"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "Edmodo منصة تُستخدم لـ:",
                                options: [
                                    "أ) إنشاء صفحات ويب",
                                    "ب) التواصل بين المعلم والطلاب",
                                    "ج) المونتاج",
                                    "د) إنتاج إنفوجرافيك"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "أداة Symbaloo تُستخدم في:",
                                options: [
                                    "أ) تجميع الروابط وتنظيم مصادر التعلم",
                                    "ب) تصوير فيديو",
                                    "ج) تصميم ألعاب",
                                    "د) كتابة مقالات"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "متابعة تقدم الطالب في PLE تتم عبر:",
                                options: [
                                    "أ) التخمين",
                                    "ب) أدوات التتبع الرقمية",
                                    "ج) عدم تسجيل أي بيانات",
                                    "د) قياس واحد فقط"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14
                    }
                }
            ]
        }
    ]
},
      {
    id: "course-5",
    title: "الإعلام الرقمي التربوي",
    level: "متوسط",
    img: "https://picsum.photos/400/300?random=5",
    videosCount: 10, // تم تصحيحه ليصبح 10 فيديوهات
    duration: "4 ساعات",
    modules: [
        { 
            id: "pre-exam", 
            title: "الامتحان القبلي", 
            videos: [
                { 
                    id: "pre-exam1", 
                    title: "اختبار تقييم المستوى - الإعلام الرقمي التربوي", 
                    desc: "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية بمفاهيم وأدوات الإعلام الرقمي التربوي قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    isPreExam: true,
                    examData: {
                        title: "الامتحان القبلي - الإعلام الرقمي التربوي",
                        description: "اختبر معرفتك الحالية بمفاهيم وأدوات الإعلام الرقمي التربوي. هذا الامتحان القبلي سيساعد في تحديد نقاط القوة والضعف قبل بدء الكورس.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "الهدف الأساسي من الإعلام الرقمي التربوي هو:",
                                options: [
                                    "أ) الترفيه فقط",
                                    "ب) دعم التعلم عبر الوسائط المرئية والصوتية",
                                    "ج) تقليل المشاركة",
                                    "د) إلغاء التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "Canva تُستخدم في:",
                                options: [
                                    "أ) تقطيع الفيديو",
                                    "ب) تصميم إنفوجرافيك",
                                    "ج) تحليل بيانات",
                                    "د) إعداد اختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "CapCut أداة خاصة بـ:",
                                options: [
                                    "أ) المونتاج",
                                    "ب) كتابة المقالات",
                                    "ج) تصميم الجداول",
                                    "د) إنشاء اختبارات"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من خصائص الفيديو التعليمي الجيد:",
                                options: [
                                    "أ) طويل وممل",
                                    "ب) واضح ومختصر",
                                    "ج) بلا صوت",
                                    "د) بلا محتوى"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "تحسين الصوت في الفيديو يتم من خلال:",
                                options: [
                                    "أ) تجاهل الضوضاء",
                                    "ب) إضافة فلترات وتنقية",
                                    "ج) تسجيل في شارع مزدحم",
                                    "د) تقليل جودة الميكروفون"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "الإنفوجرافيك يساعد في:",
                                options: [
                                    "أ) زيادة التعقيد",
                                    "ب) تبسيط المعلومات بصريًا",
                                    "ج) إلغاء المحتوى",
                                    "د) تكرار الشرح"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "OBS يُستخدم لـ:",
                                options: [
                                    "أ) تصوير الشاشة",
                                    "ب) تحرير الصور",
                                    "ج) قراءة كتب",
                                    "د) إدارة الفصول"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "عند تصوير فيديو تعليمي يجب:",
                                options: [
                                    "أ) تجاهل الإضاءة",
                                    "ب) الانتباه للزاوية والإضاءة والصوت",
                                    "ج) الصراخ في الفيديو",
                                    "د) التسجيل في مكان مزعج"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "ملف السيناريو (Storyboard) يُستخدم لـ:",
                                options: [
                                    "أ) تنظيم أماكن التصوير وتسلسل اللقطات",
                                    "ب) تصحيح الاختبارات",
                                    "ج) كتابة تقرير",
                                    "د) إعداد قواعد الصف"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الفيديو الجيد للطلاب يجب أن يكون:",
                                options: [
                                    "أ) ممتلئًا بالصوت العالي",
                                    "ب) منظمًا — واضح الرسالة",
                                    "ج) بدون صور",
                                    "د) رديء الجودة"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14,
                        noCertificate: true
                    }
                }
            ]
        },
        { 
            id: "m1", 
            title: "مقدمة وأهداف الكورس", 
            videos: [
                { 
                    id: "v1", 
                    title: "مقدمة الكورس: الإعلام الرقمي التربوي", 
                    desc: "يهدف هذا البرنامج إلى تمكين المعلمين من استخدام وسائل الإعلام الرقمية في تحسين وتطوير العملية التعليمية، وتحويل المحتوى التعليمي التقليدي إلى محتوى إعلامي جذاب وتفاعلي يلبي احتياجات الجيل الرقمي.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v2", 
                    title: "الأهداف العامة للكورس", 
                    desc: "1. تعريف المعلمين بمفهوم الإعلام الرقمي التربوي وأهميته في العصر الحديث.\n2. تدريب المعلمين على إنتاج محتوى إعلامي تعليمي متنوع (فيديو، صوت، إنفوجرافيك).\n3. تمكين المعلمين من استخدام أدوات الإعلام الرقمي في تصميم الدروس التفاعلية.\n4. تطوير مهارات المعلمين في سرد القصص التعليمية عبر الوسائط الرقمية.\n5. تعزيز قدرة المعلمين على إنشاء قنوات اتصال فعالة مع الطلاب عبر المنصات الرقمية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m2", 
            title: "المحتوى التفصيلي", 
            videos: [
                { 
                    id: "v3", 
                    title: "الجلسة الأولى: أساسيات الإعلام الرقمي التربوي", 
                    desc: "مفهوم الإعلام الرقمي التربوي وأهميته في التعليم المعاصر، الفرق بين الإعلام التقليدي والإعلام الرقمي، أنواع المحتوى الإعلامي التعليمي (فيديو، صوت، نص تفاعلي، رسوم متحركة)، معايير اختيار الوسيلة الإعلامية المناسبة للمحتوى التعليمي، أخلاقيات الإعلام الرقمي التربوي وحقوق النشر.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v4", 
                    title: "الجلسة الثانية: تصميم المحتوى البصري التعليمي", 
                    desc: "مقدمة عن التصميم الجرافيكي للتعليم، استخدام Canva لتصميم الوسائط التعليمية: \n- تصميم العروض التقديمية التفاعلية\n- إنشاء الإنفوجرافيك التعليمي\n- تصميم الملصقات والبطاقات التعليمية\n- إنشاء القصس المصورة (Storyboards)\nمبادئ التصميم التعليمي الفعال (البساطة، الوضوح، التناسق)، اختيار الألوان والخطوط المناسبة للمحتوى التعليمي.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v5", 
                    title: "الجلسة الثالثة: إنتاج الفيديو التعليمي", 
                    desc: "أنواع الفيديو التعليمي (شرح، توضيحي، وثائقي، تفاعلي)، خطوات إنتاج الفيديو التعليمي:\n1. التخطيط والكتابة (السكريبت)\n2. التصوير والإضاءة\n3. المونتاج والتحرير باستخدام CapCut\n4. إضافة المؤثرات والنصوص\n5. النشر والتوزيع\nنصائح للتصوير الذاتي (Self-shooting)، إضافة التفاعلية للفيديو التعليمي، تحسين جودة الصوت والصورة.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v6", 
                    title: "الجلسة الرابعة: البودكاست والراديو التعليمي الرقمي", 
                    desc: "مفهوم البودكاست التعليمي وفوائده، خطوات إنشاء بودكاست تعليمي:\n1. اختيار الموضوع والجمهور\n2. كتابة السكريبت الصوتي\n3. التسجيل الصوتي وجودة الصوت\n4. المونتاج الصوتي\n5. النشر على منصات البودكاست\nأدوات التسجيل الصوتي (الهاتف، الميكروفونات)، منصات نشر البودكاست (Anchor, Spotify, Apple Podcasts)، نصائح لتقديم بودكاست تعليمي جذاب.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v7", 
                    title: "الجلسة الخامسة: السرد القصصي الرقمي", 
                    desc: "فن سرد القصص في التعليم، أدوات السرد القصصي الرقمي:\n- Book Creator لإنشاء الكتب الرقمية التفاعلية\n- Adobe Spark للقصص المصورة\n- Sutori للجداول الزمنية التفاعلية\nدمج الوسائط المتعددة في القصة التعليمية، تصميم الشخصيات والحوارات التعليمية، إنشاء القصص التفاعلية التي تشارك الطلاب في صنعها.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v8", 
                    title: "الجلسة السادسة: إدارة المنصات الإعلامية التعليمية", 
                    desc: "إنشاء وإدارة القنوات التعليمية على YouTube، استخدام منصات التواصل الاجتماعي في التعليم:\n- إنشاء صفحات تعليمية على Facebook\n- حسابات تعليمية على Instagram و TikTok\n- استخدام Twitter للتعليم السريع\nإستراتيجيات التسويق للمحتوى التعليمي، تحليل أداء المحتوى التعليمي (التحليلات)، التفاعل مع الجمهور التعليمي عبر المنصات الرقمية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                },
                { 
                    id: "v9", 
                    title: "الجلسة السابعة: التخطيط لحملة إعلامية تعليمية", 
                    desc: "تصميم حملة إعلامية تعليمية متكاملة، تحديد الأهداف والجمهور المستهدف، اختيار الوسائط المناسبة، جدولة النشر، قياس النتائج والتقييم، دراسة حالة: حملة توعوية مدرسية، حملة تعليمية لمادة دراسية، إدارة الأزمات الإعلامية في المؤسسات التعليمية.",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m3", 
            title: "نواتج التعلم", 
            videos: [
                { 
                    id: "v10", 
                    title: "نواتج التعلم النهائية", 
                    desc: "بنهاية هذا الكورس، سيكون المتدرب قادراً على:\n1. إنتاج فيديو تعليمي متكامل (من التخطيط إلى النشر)\n2. تصميم وإنفوجرافيك تعليمي احترافي\n3. إنشاء بودكاست تعليمي وإدارته\n4. تطوير حملة إعلامية تعليمية صغيرة\n5. إدارة منصة إعلامية تعليمية على إحدى وسائل التواصل\n6. دمج وسائط الإعلام الرقمي في خطط الدروس اليومية",
                    src: "https://www.youtube.com/embed/dQw4w9WgXcQ"
                }
            ]
        },
        { 
            id: "m4", 
            title: "الامتحان النهائي", 
            videos: [
                { 
                    id: "exam1", 
                    title: "اختبار الإعلام الرقمي التربوي", 
                    desc: "اختبر معرفتك في مفاهيم وأدوات الإعلام الرقمي التربوي. هذا الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    src: "",
                    duration: "15 دقيقة",
                    isExam: true,
                    examData: {
                        title: "اختبار الإعلام الرقمي التربوي",
                        description: "اختبر فهمك لمفاهيم وأدوات الإعلام الرقمي التربوي. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                        questions: [
                            {
                                id: 1,
                                type: "mcq",
                                question: "الهدف الأساسي من الإعلام الرقمي التربوي هو:",
                                options: [
                                    "أ) الترفيه فقط",
                                    "ب) دعم التعلم عبر الوسائط المرئية والصوتية",
                                    "ج) تقليل المشاركة",
                                    "د) إلغاء التفاعل"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 2,
                                type: "mcq",
                                question: "Canva تُستخدم في:",
                                options: [
                                    "أ) تقطيع الفيديو",
                                    "ب) تصميم إنفوجرافيك",
                                    "ج) تحليل بيانات",
                                    "د) إعداد اختبارات"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 3,
                                type: "mcq",
                                question: "CapCut أداة خاصة بـ:",
                                options: [
                                    "أ) المونتاج",
                                    "ب) كتابة المقالات",
                                    "ج) تصميم الجداول",
                                    "د) إنشاء اختبارات"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 4,
                                type: "mcq",
                                question: "من خصائص الفيديو التعليمي الجيد:",
                                options: [
                                    "أ) طويل وممل",
                                    "ب) واضح ومختصر",
                                    "ج) بلا صوت",
                                    "د) بلا محتوى"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 5,
                                type: "mcq",
                                question: "تحسين الصوت في الفيديو يتم من خلال:",
                                options: [
                                    "أ) تجاهل الضوضاء",
                                    "ب) إضافة فلترات وتنقية",
                                    "ج) تسجيل في شارع مزدحم",
                                    "د) تقليل جودة الميكروفون"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 6,
                                type: "mcq",
                                question: "الإنفوجرافيك يساعد في:",
                                options: [
                                    "أ) زيادة التعقيد",
                                    "ب) تبسيط المعلومات بصريًا",
                                    "ج) إلغاء المحتوى",
                                    "د) تكرار الشرح"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 7,
                                type: "mcq",
                                question: "OBS يُستخدم لـ:",
                                options: [
                                    "أ) تصوير الشاشة",
                                    "ب) تحرير الصور",
                                    "ج) قراءة كتب",
                                    "د) إدارة الفصول"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 8,
                                type: "mcq",
                                question: "عند تصوير فيديو تعليمي يجب:",
                                options: [
                                    "أ) تجاهل الإضاءة",
                                    "ب) الانتباه للزاوية والإضاءة والصوت",
                                    "ج) الصراخ في الفيديو",
                                    "د) التسجيل في مكان مزعج"
                                ],
                                correctAnswer: 1,
                                points: 2
                            },
                            {
                                id: 9,
                                type: "mcq",
                                question: "ملف السيناريو (Storyboard) يُستخدم لـ:",
                                options: [
                                    "أ) تنظيم أماكن التصوير وتسلسل اللقطات",
                                    "ب) تصحيح الاختبارات",
                                    "ج) كتابة تقرير",
                                    "د) إعداد قواعد الصف"
                                ],
                                correctAnswer: 0,
                                points: 2
                            },
                            {
                                id: 10,
                                type: "mcq",
                                question: "الفيديو الجيد للطلاب يجب أن يكون:",
                                options: [
                                    "أ) ممتلئًا بالصوت العالي",
                                    "ب) منظمًا — واضح الرسالة",
                                    "ج) بدون صور",
                                    "د) رديء الجودة"
                                ],
                                correctAnswer: 1,
                                points: 2
                            }
                        ],
                        maxScore: 20,
                        duration: "15 دقيقة",
                        passingScore: 14
                    }
                }
            ]
        }
    ]
},
{
    "id": "course-6",
    "title": "إنتاج وحدات تعلم احترافية - من التصميم إلى التنفيذ",
    "level": "متقدم",
    "img": "https://picsum.photos/400/300?random=2",
    "videosCount": 15,
    "duration": "25-30 ساعة (عملية ومشروع)",
    "modules": [
        { 
            "id": "pre-exam", 
            "title": "الامتحان القبلي", 
            "videos": [
                { 
                    "id": "pre-exam2", 
                    "title": "اختبار تقييم المستوى - تصميم وحدات التعلم", 
                    "desc": "هذا الامتحان القبلي مصمم لتقييم معرفتك الحالية بمبادئ التصميم التعليمي وإنتاج المواد التعليمية قبل بدء الكورس. الامتحان يتكون من 10 أسئلة اختيار من متعدد.",
                    "src": "",
                    "duration": "15 دقيقة",
                    "isExam": true,
                    "isPreExam": true,
                    "examData": {
                        "title": "الامتحان القبلي - إنتاج وحدات التعلم",
                        "description": "اختبر معرفتك الحالية بمفاهيم التصميم التعليمي، كتابة الأهداف، واستراتيجيات التقويم. هذا سيساعد في توجيه تعلمك خلال الكورس.",
                        "questions": [
                            {
                                "id": 1,
                                "type": "mcq",
                                "question": "ما الفرق الرئيسي بين 'الدرس' و'وحدة التعلم'؟",
                                "options": [
                                    "أ) عدد الصفحات",
                                    "ب) المدة الزمنية فقط",
                                    "ج) تركيزها على مفهوم أو مشكلة شاملة تتضمن عدة دروس وأنشطة وتقويمات",
                                    "د) أنها تتطلب كتبًا إضافية"
                                ],
                                "correctAnswer": 2,
                                "points": 2
                            },
                            {
                                "id": 2,
                                "type": "mcq",
                                "question": "إطار 'التصميم العكسي' (Backward Design) يبدأ بـ:",
                                "options": [
                                    "أ) اختيار الأنشطة المسلية",
                                    "ب) تحديد الأدوات التقنية",
                                    "ج) تحديد النتائج المرجوة (الأهداف والفهم) أولاً",
                                    "د) كتابة المحتوى التفصيلي"
                                ],
                                "correctAnswer": 2,
                                "points": 2
                            },
                            {
                                "id": 3,
                                "type": "mcq",
                                "question": "الأهداف التعليمية الجيدة (SMART) يجب أن تكون:",
                                "options": [
                                    "أ) عامة وفضفاضة",
                                    "ب) قابلة للقياس والملاحظة",
                                    "ج) طويلة ومعقدة",
                                    "د) متروكة لتفسير الطالب"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            },
                            {
                                "id": 4,
                                "type": "mcq",
                                "question": "أي مما يلي مثال على 'مهمة أداء' (Performance Task)؟",
                                "options": [
                                    "أ) اختبار من 10 أسئلة اختيار من متعدد",
                                    "ب) حفظ تعريفات",
                                    "ج) إعداد عرض تقديمي لمشروع حل مشكلة مجتمعية",
                                    "د) حل تمارين في الكتاب"
                                ],
                                "correctAnswer": 2,
                                "points": 2
                            },
                            {
                                "id": 5,
                                "type": "mcq",
                                "question": "نماذج التقييم (Rubrics) تفيد في:",
                                "options": [
                                    "أ) زيادة وقت التصحيح",
                                    "ب) إعطاء تغذية راجعة غامضة",
                                    "ج) توضيح معايير النجاح للطالب والمعلم بشكل موضوعي",
                                    "د) استخدامها مرة واحدة فقط"
                                ],
                                "correctAnswer": 2,
                                "points": 2
                            },
                            {
                                "id": 6,
                                "type": "mcq",
                                "question": "الأسئلة الأساسية (Essential Questions):",
                                "options": [
                                    "أ) لها إجابة واحدة صحيحة",
                                    "ب) تحفز النقاش والتفكير النقدي والبحث",
                                    "ج) تُطرح في نهاية الوحدة فقط",
                                    "د) تعتمد على التذكر الحرفي"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            },
                            {
                                "id": 7,
                                "type": "mcq",
                                "question": "التعلم النشط يركز على:",
                                "options": [
                                    "أ) استماع الطالب السلبي للمعلم",
                                    "ب) قيام الطالب بأنشطة تفكير وتطبيق وتواصل",
                                    "ج) إكمال أكبر قدر من المنهج",
                                    "د) الاعتماد الكلي على الكتاب المدرسي"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            },
                            {
                                "id": 8,
                                "type": "mcq",
                                "question": "التمايز (Differentiation) في التدريس يعني:",
                                "options": [
                                    "أ) تعليم جميع الطلاب بنفس الطريقة",
                                    "ب) تكييف المحتوى والأنشطة لتناسب فروق الطلاب وقدراتهم",
                                    "ج) فصل الطلاب المتفوقين عن الضعاف",
                                    "د) تقليل مقدار التعلم للبعض"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            },
                            {
                                "id": 9,
                                "type": "mcq",
                                "question": "أي مما يلي يُعد 'تقييمًا تكوينيًّا' (Formative)?",
                                "options": [
                                    "أ) الامتحان النهائي للفصل",
                                    "ب) ملاحظة سريعة خلال النقاش وتعديل الشرح بناء عليها",
                                    "ج) تقدير الدرجات النهائية",
                                    "د) تقرير نهاية العام"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            },
                            {
                                "id": 10,
                                "type": "mcq",
                                "question": "مكونات وحدة التعلم المتكاملة تشمل عادة:",
                                "options": [
                                    "أ) العنوان فقط",
                                    "ب) خطة المعلم، مواد الطالب، أدوات التقويم",
                                    "ج) قائمة الحضور والغياب",
                                    "د) صور الزخارف فقط"
                                ],
                                "correctAnswer": 1,
                                "points": 2
                            }
                        ],
                        "maxScore": 20,
                        "duration": "15 دقيقة",
                        "passingScore": 12,
                        "noCertificate": true
                    }
                }
            ]
        },
        { 
            "id": "m1", 
            "title": "المقدمة والأسس", 
            "videos": [
                { 
                    "id": "v1", 
                    "title": "مرحباً بك في عالم تصميم التعلم الاحترافي", 
                    "desc": "افتتاحية الكورس تشرح أهمية إتقان مهارة إنتاج وحدات التعلم كأحد أركان التميز المهني للمعلم. نظرة عامة على الرحلة التي سنخوضها من الفكرة إلى الوحدة الكاملة الجاهزة للتطبيق.",
                    "src": "https://www.youtube.com/embed/example1"
                },
                { 
                    "id": "v2", 
                    "title": "أهداف الكورس وما ستتمكن من إنتاجه", 
                    "desc": "تفصيل للأهداف العامة: فهم إطار UBD، صياغة الأهداف والأسئلة الأساسية، تصميم مهمة أداء تقويمية، وتجميع كل مكونات الوحدة في منتج نهائي احترافي. ستخرج بنموذج عملي لوحدة تعلم في تخصصك.",
                    "src": "https://www.youtube.com/embed/example2"
                }
            ]
        },
        { 
            "id": "m2", 
            "title": "المرحلة ١: التصميم - تحديد النتائج", 
            "videos": [
                { 
                    "id": "v3", 
                    "title": "الأسس: من UBD إلى التطبيق", 
                    "desc": "شرح عملي لمراحل التصميم العكسي الثلاث (النتائج ← الأدلة ← الخطة). لماذا نبدأ من النهاية؟ وكيف يضمن ذلك ترابط الوحدة وفعاليتها.",
                    "src": "https://www.youtube.com/embed/example3"
                },
                { 
                    "id": "v4", 
                    "title": "صياغة جوهر الوحدة: الأفكار الكبيرة والأسئلة الأساسية", 
                    "desc": "ورشة عملية: كيف تستخرج 'الفكرة الكبيرة' (Big Idea) من المنهج؟ وكيف تصوغ 'سؤالاً أساسياً' (Essential Question) يجذب انتباه الطلاب ويحفز البحث طوال الوحدة. مع أمثلة من مختلف التخصصات.",
                    "src": "https://www.youtube.com/embed/example4"
                },
                { 
                    "id": "v5", 
                    "title": "فن كتابة أهداف التعلم القابلة للقياس (SMART)", 
                    "desc": "تطبيق عملي على تحويل المعايير العامة إلى أهداف سلوكية محددة. ما الفرق بين 'أن يفهم' و 'أن يستطيع'؟ نموذج ABCD لكتابة الأهداف.",
                    "src": "https://www.youtube.com/embed/example5"
                }
            ]
        },
        { 
            "id": "m3", 
            "title": "المرحلة ٢: التقويم - تصميم الأدلة", 
            "videos": [
                { 
                    "id": "v6", 
                    "title": "قلب الوحدة: تصميم مهمة أداء تقويمية (GRASPS)", 
                    "desc": "التعرف على نموذج GRASPS لتصميم مهام واقعية. ورشة عمل: اختيار سياق (Goal)، دور للطالب (Role)، جمهور (Audience)، ومنتج (Product) يثبت الفهم. مع قوالب جاهزة للاستخدام.",
                    "src": "https://www.youtube.com/embed/example6"
                },
                { 
                    "id": "v7", 
                    "title": "بناء نماذج التقييم (Rubrics) التي توضح المسار", 
                    "desc": "كيف تبني نموذج تقييم تحليلي واضح يوضح معايير التميز لكل جزء من المهمة. التدرب على استخدام مواقع إنشاء الـ Rubrics مجاناً.",
                    "src": "https://www.youtube.com/embed/example7"
                },
                { 
                    "id": "v8", 
                    "title": "التقويم التكويني: أدوات متنوعة لقياس التعلم أثناء الرحلة", 
                    "desc": "تخطيط لأنشطة تقويمية قصيرة ومتنوعة (خروج من الباب Exit Tickets، مناقشات، عروض مصغرة) تتيح لك تعديل مسار التدريس بناء على فهم الطلاب.",
                    "src": "https://www.youtube.com/embed/example8"
                }
            ]
        },
        { 
            "id": "m4", 
            "title": "المرحلة ٣: التنفيذ - تصميم خطة التعلم", 
            "videos": [
                { 
                    "id": "v9", 
                    "title": "تسلسل الأنشطة باستخدام إطار WHERETO", 
                    "desc": "كيف تنظم رحلة التعلم من البداية إلى النهاية بشكل جذاب ومنطقي؟ تطبيق عملي على إطار WHERETO لضمان شمولية الخطة (التهيئة، الاستكشاف، الشرح، التطبيق، التقويم).",
                    "src": "https://www.youtube.com/embed/example9"
                },
                { 
                    "id": "v10", 
                    "title": "اختيار واستخدام استراتيجيات التعلم النشط المناسبة", 
                    "desc": "مراجعة مكتبة من استراتيجيات التعلم النشط (مثل: رؤوس مرقمة، معرض المشي، مناقشة كاروسيل) وكيف تختار المناسب منها لأهداف كل جلسة في وحدتك.",
                    "src": "https://www.youtube.com/embed/example10"
                },
                { 
                    "id": "v11", 
                    "title": "التمايز (التفريد): تصميم مسارات للتنوع داخل الفصل", 
                    "desc": "كيف تصمم الوحدة لتناسب المتعلمين السريعين، ومن يحتاجون دعمًا إضافيًا؟ أفكار عملية لإضافة خيارات في المحتوى، العمليات، والمخرجات.",
                    "src": "https://www.youtube.com/embed/example11"
                }
            ]
        },
        { 
            "id": "m5", 
            "title": "الإنتاج والتجميع", 
            "videos": [
                { 
                    "id": "v12", 
                    "title": "ورشة التجميع: من المكونات إلى الوثيقة النهائية", 
                    "desc": "جلسة عملية مباشرة نستخدم فيها قالبًا جاهزًا لوحدة التعلم (على Google Docs أو Word). كيف ترتب المكونات (الأهداف، الخطة الزمنية، المواد، التقويم) في وثيقة واحدة مهنية.",
                    "src": "https://www.youtube.com/embed/example12"
                },
                { 
                    "id": "v13", 
                    "title": "إنتاج مواد الطالب الجذابة: من النظرية إلى Canva", 
                    "desc": "التطبيق على استخدام Canva أو Genially لتصميم أوراق العمل، أدلة المشروع، والمواد البصرية التي ترفع من تفاعل الطالب مع الوحدة.",
                    "src": "https://www.youtube.com/embed/example13"
                },
                { 
                    "id": "v14", 
                    "title": "التغذية الراجعة ومراجعة الأقران", 
                    "desc": "كيف تعرض مسودة وحدتك على زملاء لك للحصول على ملاحظات بناءة؟ واستخدام قائمة مراجعة (Checklist) لمراجعة ذاتية شاملة قبل النشر.",
                    "src": "https://www.youtube.com/embed/example14"
                }
            ]
        },
        { 
            "id": "m6", 
            "title": "نواتج التعلم والمشروع النهائي", 
            "videos": [
                { 
                    "id": "v15", 
                    "title": "عرض النواتج: ما الذي ستكون قادراً على فعله بنهاية الكورس؟", 
                    "desc": "ملخص مرئي للمخرجات: 1) وحدة تعلم كاملة جاهزة للتطبيق. 2) مهمة أداء (GRASPS) مع نموذج تقييم. 3) مجموعة من المواد التفاعلية للطلاب. 4) فهم عميق لإطار التصميم الاحترافي.",
                    "src": "https://www.youtube.com/embed/example15"
                }
            ]
        },
        { 
            "id": "m7", 
            "title": "الامتحان النهائي والمشروع", 
            "videos": [
                { 
                    "id": "exam2", 
                    "title": "الاختبار النظري النهائي", 
                    "desc": "اختبر فهمك النظري لمبادئ تصميم وحدات التعلم التي تعلمتها خلال الكورس. هذا الامتحان شرط للحصول على الشهادة.",
                    "src": "",
                    "duration": "20 دقيقة",
                    "isExam": true,
                    "examData": {
                        "title": "الاختبار النظري النهائي - إنتاج وحدات التعلم",
                        "description": "اختبر إتقانك للمفاهيم الأساسية في التصميم التعليمي وإنتاج الوحدات. أسئلة متقدمة قليلاً عن الامتحان القبلي.",
                        "questions": [
                            {
                                "id": 1,
                                "type": "mcq",
                                "question": "في إطار UBD، أي مما يلي يمثل المرحلة الأكثر أهمية والتي تحدد كل ما يليها؟",
                                "options": [
                                    "أ) اختيار الكتب",
                                    "ب) تحديد النتائج المرجوة (الأهداف والفهم)",
                                    "ج) شراء الأدوات التقنية",
                                    "د) تخطيط الرحلات"
                                ],
                                "correctAnswer": 1,
                                "points": 3
                            },
                            {
                                "id": 2,
                                "type": "mcq",
                                "question": "أي من هذه الأسئلة يعتبر 'سؤالاً أساسياً' (Essential Question) جيداً؟",
                                "options": [
                                    "أ) متى بدأت الحرب العالمية الثانية؟",
                                    "ب) كيف يمكن للصوت أن يحمل مشاعر لا تحملها الكلمات؟ (لمادة لغة)",
                                    "ج) ما هو قانون الجذب العام؟",
                                    "د) كم عدد أضلاع المثلث؟"
                                ],
                                "correctAnswer": 1,
                                "points": 3
                            },
                            {
                                "id": 3,
                                "type": "mcq",
                                "question": "في نموذج مهمة الأداء GRASPS، الحرف 'S' الثاني (الآخر) يرمز إلى:",
                                "options": [
                                    "أ) Student (طالب)",
                                    "ب) Situation (الموقف أو السيناريو)",
                                    "ج) Standards (معايير النجاح)",
                                    "د) Solution (الحل)"
                                ],
                                "correctAnswer": 2,
                                "points": 3
                            },
                            {
                                "id": 4,
                                "type": "mcq",
                                "question": "إطار WHERETO في التصميم يساعد المعلم على:",
                                "options": [
                                    "أ) اختيار الملابس المناسبة",
                                    "ب) تنظيم وترتيب أنشطة التعلم بشكل استراتيجي",
                                    "ج) كتابة تقارير الإدارة فقط",
                                    "د) تصميم شعار المدرسة"
                                ],
                                "correctAnswer": 1,
                                "points": 3
                            },
                            {
                                "id": 5,
                                "type": "mcq",
                                "question": "الفرق الرئيسي بين التقويم التكويني والتقويم الختامي في وحدة التعلم هو:",
                                "options": [
                                    "أ) التكويني لأجل التعلم والتطوير *أثناء* الرحلة، الختامي لتقييم التعلم *في نهاية* الرحلة.",
                                    "ب) التكويني يعطى مرة واحدة، الختامي متكرر.",
                                    "ج) لا فرق بينهما.",
                                    "د) التكويني أهم من الختامي دائماً."
                                ],
                                "correctAnswer": 0,
                                "points": 3
                            }
                        ],
                        "maxScore": 15,
                        "duration": "20 دقيقة",
                        "passingScore": 10
                    }
                },
                {
                    "id": "final-project",
                    "title": "المشروع التطبيقي النهائي: تسليم وحدة التعلم",
                    "desc": "**هذا هو التكليف الأساسي للحصول على الشهادة.** قم برفع ملف وحدة التعلم الكاملة التي صممتها خلال الكورس (باستخدام القالب المقدم) ليتم تقييمها من قبل المدرب.",
                    "src": "",
                    "duration": "مشروع",
                    "isProject": true,
                    "projectData": {
                        "title": "تسليم وحدة التعلم الاحترافية",
                        "description": "قم بتصميم وحدة تعلم كاملة في تخصصك (8-12 حصة) تطبق جميع مبادئ الكورس. يجب أن تتضمن: 1) وثيقة الوحدة كاملة بمراحل UBD. 2) مهمة أداء (GRASPS) مع نموذج تقييم (Rubric). 3) عينتين على الأقل من مواد الطالب المصممة. 4) خطة الدروس مفصلة باستخدام إطار WHERETO.",
                        "submissionType": "file-upload", // أو link
                        "maxScore": 85,
                        "passingScore": 60
                    }
                }
            ]
        }
    ]
}];

// تهيئة الصفحة الرئيسية فقط
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    document.addEventListener('DOMContentLoaded', function() {
        // إخفاء التحميل الأولي - مع التحقق من وجوده
        const preloader = document.getElementById('preloader');
        if (preloader) { // تأكد أن العنصر موجود
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1000);
        }

        // تهيئة تأثير الكتابة
        if (document.getElementById('typed')) { // تحقق من وجود عنصر typed أيضاً
            const typed = new Typed('#typed', {
                strings: ['طور مهاراتك التدريسية لمرحلة متقدمة'],
                typeSpeed: 50,
                backSpeed: 0,
                loop: false,
                showCursor: true,
                cursorChar: '|',
                onComplete: function() {
                    const subtitle = document.getElementById('hero-subtitle');
                    if (subtitle) { // تحقق من وجود subtitle
                        subtitle.style.opacity = '1';
                    }
                }
            });
        }
        // تهيئة الكشف عن التمرير
        ScrollReveal().reveal('.section-title, .about-content, .feature-card, .course-card, .faq-item', {
            distance: '20px',
            duration: 600,
            easing: 'ease-out',
            interval: 100
        });

        // ملء الكورسات
        const coursesContainer = document.getElementById('coursesContainer');
        
        courses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.setAttribute('data-course-id', course.id);
            
            courseCard.innerHTML = `
                <div class="course-image">
                    <img src="${course.img}" alt="${course.title}" loading="lazy">
                </div>
                <div class="course-content">
                    <span class="course-level">${course.level}</span>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-meta">
                        <span><i class="fas fa-video"></i> ${course.videosCount} فيديو</span>
                        <span><i class="fas fa-clock"></i> ${course.duration}</span>
                    </div>
                    <button class="btn btn-outline view-course-btn">عرض المحتوى</button>
                </div>
            `;
            
            coursesContainer.appendChild(courseCard);
        });

        // فتح مودال الكورس
        document.querySelectorAll('.view-course-btn').forEach((btn, index) => {
            btn.addEventListener('click', function() {
                const courseCard = this.closest('.course-card');
                const courseId = courseCard.getAttribute('data-course-id');
                openCourseModal(courseId);
            });
        });


        // إغلاق المودال
        const modalClose = document.getElementById('modalClose');
        const courseModal = document.getElementById('courseModal');
        
        modalClose.addEventListener('click', function() {
            courseModal.style.display = 'none';
            document.getElementById('videoFrame').src = '';
        });
        
        courseModal.addEventListener('click', function(e) {
            if (e.target === courseModal) {
                courseModal.style.display = 'none';
                document.getElementById('videoFrame').src = '';
            }
        });

        loadProgress();
    });

}
if (window.location.pathname.includes('login.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        let isLoggedIn = false;

        const elements = {
            loginTab: document.getElementById('login-tab'),
            recoverTab: document.getElementById('recover-tab'),
            loginForm: document.getElementById('login-form'),
            recoverForm: document.getElementById('recover-form'),
            loginBtn: document.getElementById('login-btn'),
            recoverBtn: document.getElementById('recover-btn'),
            switchToRecover: document.getElementById('switch-to-recover'),
            switchToLogin: document.getElementById('switch-to-login'),
            successMessage: document.getElementById('success-message')
        };

        function switchAuthTab(tab) {
            const isLogin = tab === 'login';
            
            [elements.loginTab, elements.recoverTab].forEach((el, index) => {
                if (el) el.classList.toggle('active', index === (isLogin ? 0 : 1));
            });
            
            [elements.loginForm, elements.recoverForm].forEach((el, index) => {
                if (el) el.classList.toggle('active', index === (isLogin ? 0 : 1));
            });
            
            if (elements.successMessage) {
                elements.successMessage.style.display = 'none';
            }
        }

        function handleLogin() {
            const email = document.getElementById('login-email');
            const password = document.getElementById('login-password');
            
            if (!email || !password || !email.value || !password.value) {
                alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
                return;
            }
            
            isLoggedIn = true;
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email.value);
            
            window.location.href = 'index.html';
        }

        function handleRecoverAccount() {
            const email = document.getElementById('recover-email');
            
            if (!email || !email.value) {
                alert('الرجاء إدخال البريد الإلكتروني');
                return;
            }
            
            if (elements.successMessage) {
                elements.successMessage.style.display = 'block';
                setTimeout(() => {
                    switchAuthTab('login');
                    elements.successMessage.style.display = 'none';
                    email.value = '';
                }, 3000);
            }
        }

        // إعداد الأحداث
        if (elements.loginBtn) elements.loginBtn.addEventListener('click', handleLogin);
        if (elements.recoverBtn) elements.recoverBtn.addEventListener('click', handleRecoverAccount);
        if (elements.switchToRecover) elements.switchToRecover.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('recover');
        });
        if (elements.switchToLogin) elements.switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('login');
        });
        if (elements.loginTab) elements.loginTab.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('login');
        });
        if (elements.recoverTab) elements.recoverTab.addEventListener('click', (e) => {
            e.preventDefault();
            switchAuthTab('recover');
        });

        // إخفاء رسالة النجاح في البداية
        if (elements.successMessage) {
            elements.successMessage.style.display = 'none';
        }
        
        // تفعيل زر Enter لتسجيل الدخول
        const loginPassword = document.getElementById('login-password');
        if (loginPassword) {
            loginPassword.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleLogin();
                }
            });
        }
    });
}

// الدوال العامة المشتركة

// فتح مودال الكورس
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    document.getElementById('modalCourseTitle').textContent = course.title;
    document.getElementById('courseModal').style.display = 'block';
    
    // ملء الوحدات
    const modulesSidebar = document.getElementById('modulesSidebar');
    modulesSidebar.innerHTML = '';
    
    course.modules.forEach(module => {
        const moduleElement = document.createElement('div');
        moduleElement.className = 'module';
        
        let moduleHTML = `
            <div class="module-header">
                <span>${module.title}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="module-content">
        `;
        
        module.videos.forEach(video => {
            const isCompleted = isVideoCompleted(courseId, video.id);
            
            moduleHTML += `
                <div class="video-item" data-video-id="${video.id}" data-course-id="${courseId}">
                    <i class="fas ${isCompleted ? 'fa-check-circle video-check' : 'fa-play-circle'}"></i>
                    <span>${video.title}</span>
                </div>
            `;
        });
        
        moduleHTML += '</div>';
        moduleElement.innerHTML = moduleHTML;
        modulesSidebar.appendChild(moduleElement);
    });
    
    // تفعيل فتح/إغلاق الوحدات
    document.querySelectorAll('.module-header').forEach(header => {
        header.addEventListener('click', function() {
            const moduleContent = this.nextElementSibling;
            const isOpen = moduleContent.style.display === 'block';
            
            // إغلاق جميع الوحدات الأخرى
            document.querySelectorAll('.module-content').forEach(content => {
                content.style.display = 'none';
            });
            
            document.querySelectorAll('.module-header i').forEach(icon => {
                icon.style.transform = 'rotate(0deg)';
            });
            
            if (!isOpen) {
                moduleContent.style.display = 'block';
                this.querySelector('i').style.transform = 'rotate(180deg)';
            }
        });
    });
    
    // تفعيل النقر على الفيديوهات
    document.querySelectorAll('.video-item').forEach(item => {
        item.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            const courseId = this.getAttribute('data-course-id');
            
            playVideo(courseId, videoId);
            
            // إزالة النشط من جميع الفيديوهات وإضافته للفيديو الحالي
            document.querySelectorAll('.video-item').forEach(v => {
                v.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // تشغيل أول فيديو تلقائياً
    if (course.modules.length > 0 && course.modules[0].videos.length > 0) {
        const firstVideo = course.modules[0].videos[0];
        playVideo(courseId, firstVideo.id);
        
        // تفعيل أول وحدة
        document.querySelector('.module-header').click();
        
        // تفعيل أول فيديو
        document.querySelector('.video-item').classList.add('active');
    }
}

function playVideo(courseId, videoId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    let video = null;
    
    for (const module of course.modules) {
        video = module.videos.find(v => v.id === videoId);
        if (video) break;
    }
    
    if (!video) return;
    
    // تنظيف أي اختبار سابق
    const existingExam = document.getElementById('examContainer');
    if (existingExam) {
        existingExam.remove();
    }
    
    // إعادة عرض الفيديو وأزرار التحكم
    document.getElementById('videoFrame').style.display = 'block';
    document.getElementById('completeBtn').style.display = 'block';
    
    // إذا كان فيديو عادي (غير اختبار)
    if (!video.isExam) {
        document.getElementById('videoFrame').src = video.src;
        document.getElementById('videoTitle').textContent = video.title;
        document.getElementById('videoDesc').textContent = video.desc;
        
        // تفعيل زر الإكمال
        const completeBtn = document.getElementById('completeBtn');
        completeBtn.onclick = function() {
            markVideoCompleted(courseId, videoId);
            completeBtn.textContent = 'تم المشاهدة ✓';
            completeBtn.disabled = true;
            // تحديث الأيقونة في القائمة
            const videoItem = document.querySelector(`.video-item[data-video-id="${videoId}"]`);
            if (videoItem) {
                videoItem.querySelector('i').className = 'fas fa-check-circle video-check';
            }
        };
        
        // إعادة تعيين زر الإكمال إذا لم يكن الفيديو مكتملاً
        if (!isVideoCompleted(courseId, videoId)) {
            completeBtn.textContent = 'تم المشاهدة';
            completeBtn.disabled = false;
        } else {
            completeBtn.textContent = 'تم المشاهدة ✓';
            completeBtn.disabled = true;
        }
    } 
    // إذا كان اختباراً
    else {
        // تشغيل الاختبار
        if (video.examData) {
            playExam(courseId, videoId, video.examData);
        }
    }
}// تحميل التقدم
function loadProgress() {
}
function getUserEmail() {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        return userEmail;
    }
    return prompt('الرجاء إدخال بريدك الإلكتروني للحصول على الشهادة:') || 'المستخدم';
}

// دالة مشاركة الشهادة
function shareCertificate(certificateId) {
    const shareUrl = `${window.location.origin}/certificate/${certificateId}`;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl)
            .then(() => {
                alert('✅ تم نسخ رابط الشهادة إلى الحافظة:\n' + shareUrl);
            })
            .catch(err => {
                console.error('خطأ في النسخ:', err);
                prompt('انسخ هذا الرابط:', shareUrl);
            });
    } else {
        prompt('انسخ هذا الرابط لمشاركة الشهادة:', shareUrl);
    }
}


function generateCertificate(course, result, userEmail = 'المستخدم') {
    const userName = userEmail.split('@')[0] || 'المستخدم';
    const certificateDate = new Date().toLocaleDateString('ar-SA');
    const certificateId = 'CERT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    
    let certificateType = 'شهادة إتمام';
    let certificateColor = '#4CAF50';
    let certificateLevel = 'مستوى جيد';
    let achievementIcon = 'fa-certificate';
    
    if (result.percentage >= 90) {
        certificateType = 'شهادة تميز ';
        certificateColor = '#FF9800';
        certificateLevel = 'مستوى متميز';
        achievementIcon = 'fa-trophy';
    } else if (result.percentage >= 80) {
        certificateType = 'شهادة تميز';
        certificateColor = '#2196F3';
        certificateLevel = 'مستوى ممتاز';
        achievementIcon = 'fa-award';
    }
    
    // إنشاء واجهة الشهادة العمودية
    const certificateModal = document.createElement('div');
    certificateModal.id = 'certificateModal';
    certificateModal.className = 'certificate-modal';
    certificateModal.innerHTML = `
        <div class="certificate-content vertical">
            <div class="certificate-header">
                <button class="close-certificate">&times;</button>
                <h3>${certificateType}</h3>
            </div>
            <div class="certificate-body">
                <div class="certificate-vertical-design" id="certificateDesign">
                    <!-- الخلفية الفخمة -->
                    <div class="certificate-background">
                        <div class="ornament top-left"></div>
                        <div class="ornament top-right"></div>
                        <div class="ornament bottom-left"></div>
                        <div class="ornament bottom-right"></div>
                        <div class="watermark">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <div class="border-decoration"></div>
                    </div>
                    
                    <!-- رأس الشهادة -->
                    <div class="certificate-header-section">
                        <div class="academy-logo">
                            <i class="fas fa-graduation-cap"></i>
                            <h2>أكاديمية التعليم الرقمي</h2>
                        </div>
                        <div class="certificate-seal" style="background: ${certificateColor}">
                            <i class="fas ${achievementIcon}"></i>
                        </div>
                    </div>
                    
                    <!-- العنوان الرئيسي -->
                    <div class="main-title-section">
                        <h1 class="certificate-main-title">${certificateType}</h1>
                        <p class="certificate-subtitle">تقديراً للجهود المتميزة في إتمام البرنامج التدريبي </p>
                    </div>
                    
                    <!-- المحتوى الرئيسي -->
                    <div class="certificate-content-section">
                        <div class="presented-to">
                            <p class="presented-label">تسلم هذه الشهادة</p>
                            <h2 class="recipient-name">${userName}</h2>
                            <p class="course-info-label">لإتمامها/ ه بنجاح دورة</p>
                            <h3 class="course-title">${course.title}</h3>
                        </div>
                        
                        <!-- أداء الطالب -->
                        <div class="performance-section">
                            <h4 class="performance-title">الأداء المتميز:</h4>
                            <div class="performance-grid">
                                <div class="performance-item">
                                    <div class="performance-icon">
                                        <i class="fas fa-chart-line"></i>
                                    </div>
                                    <div class="performance-details">
                                        <span class="label">المستوى:</span>
                                        <span class="value">${certificateLevel}</span>
                                    </div>
                                </div>
                                
                                <div class="performance-item">
                                    <div class="performance-icon">
                                        <i class="fas fa-star"></i>
                                    </div>
                                    <div class="performance-details">
                                        <span class="label">الدرجة:</span>
                                        <span class="value score-display">${result.percentage.toFixed(1)}%</span>
                                    </div>
                                </div>
                                
                                
                                </div>
                            </div>
                        </div>
                                    </div>
                        </div>
    `;
    
    document.body.appendChild(certificateModal);
    
    // إظهار الشهادة
    setTimeout(() => {
        certificateModal.classList.add('show');
    }, 100);
    
    // إغلاق الشهادة
    certificateModal.querySelector('.close-certificate').addEventListener('click', function() {
        certificateModal.classList.remove('show');
        setTimeout(() => {
            certificateModal.remove();
        }, 300);
    });
    
    // إغلاق بالنقر خارج المحتوى
    certificateModal.addEventListener('click', function(e) {
        if (e.target === certificateModal) {
            certificateModal.classList.remove('show');
            setTimeout(() => {
                certificateModal.remove();
            }, 300);
        }
    });
    
    
}

function playExam(courseId, videoId, examData) {
    // إخفاء مشغل الفيديو وأزرار التحكم
    document.getElementById('videoFrame').style.display = 'none';
    document.getElementById('completeBtn').style.display = 'none';
    
    // إزالة أي اختبار سابق
    const existingExam = document.getElementById('examContainer');
    if (existingExam) {
        existingExam.remove();
    }
    
    // تحديث العنوان والوصف
    document.getElementById('videoTitle').textContent = examData.title;
    document.getElementById('videoDesc').textContent = examData.description;
    
    // إنشاء واجهة الاختبار
    const examContainer = document.createElement('div');
    examContainer.id = 'examContainer';
    examContainer.className = 'exam-container';
    examContainer.innerHTML = `
        <div class="exam-header">
            <h3>${examData.title}</h3>
            <div class="exam-info">
                <span><i class="fas fa-question-circle"></i> ${examData.questions.length} سؤال</span>
                <span><i class="fas fa-clock"></i> ${examData.duration}</span>
                <span><i class="fas fa-star"></i> ${examData.maxScore} نقطة</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" id="examProgress"></div>
            </div>
        </div>
        <div class="exam-body" id="examBody"></div>
        <div class="exam-footer">
            <button id="prevQuestion" class="btn btn-outline">السابق</button>
            <button id="nextQuestion" class="btn btn-primary">التالي</button>
            <button id="submitExam" class="btn btn-success" style="display:none;">إنهاء الاختبار</button>
        </div>
    `;
    
    // إضافة واجهة الاختبار
    document.querySelector('.modal-body').appendChild(examContainer);
    
    // متغيرات الاختبار
    let currentQuestion = 0;
    let userAnswers = new Array(examData.questions.length).fill(null);
    let certificateId = '';
    
    // دالة لحساب النتيجة
    function calculateExamScore(answers) {
        let score = 0;
        examData.questions.forEach((q, index) => {
            if (answers[index] === q.correctAnswer) {
                score += q.points;
            }
        });
        return {
            totalScore: score,
            percentage: (score / examData.maxScore) * 100,
            correctAnswers: examData.questions.filter((q, idx) => answers[idx] === q.correctAnswer).length,
            wrongAnswers: examData.questions.filter((q, idx) => answers[idx] !== q.correctAnswer && answers[idx] !== null).length
        };
    }
    
    // دالة لعرض السؤال الحالي
    function displayQuestion(index) {
        const examBody = document.getElementById('examBody');
        const question = examData.questions[index];
        
        examBody.innerHTML = `
            <div class="question-card">
                <div class="question-header">
                    <span class="question-number">سؤال ${index + 1}/${examData.questions.length}</span>
                    <span class="question-points">${question.points} نقطة</span>
                </div>
                <div class="question-text">${question.question}</div>
                <div class="question-options">
                    ${question.options.map((option, optIndex) => `
                        <div class="option" data-index="${optIndex}">
                            <input type="radio" 
                                    name="question-${index}" 
                                    id="option-${index}-${optIndex}"
                                    value="${optIndex}"
                                    ${userAnswers[index] === optIndex ? 'checked' : ''}>
                            <label for="option-${index}-${optIndex}">${option}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // تحديث شريط التقدم
        const progressPercent = ((index + 1) / examData.questions.length) * 100;
        document.getElementById('examProgress').style.width = `${progressPercent}%`;
        
        // تحديث أزرار التنقل
        document.getElementById('prevQuestion').style.display = index === 0 ? 'none' : 'inline-block';
        document.getElementById('nextQuestion').style.display = index === examData.questions.length - 1 ? 'none' : 'inline-block';
        document.getElementById('submitExam').style.display = index === examData.questions.length - 1 ? 'inline-block' : 'none';
        
        // إضافة مستمعات الأحداث للخيارات
        document.querySelectorAll('.option input').forEach(input => {
            input.addEventListener('change', function() {
                userAnswers[index] = parseInt(this.value);
            });
        });
    }
    
    // دالة لعرض النتائج
    function displayResults() {
        const userEmail = getUserEmail();
        const result = calculateExamScore(userAnswers);
        const examBody = document.getElementById('examBody');
        const course = courses.find(c => c.id === courseId);
        
        
        examBody.innerHTML = `
            <div class="results-card">
                <div class="results-header ${result.percentage >= 70 ? 'success' : 'fail'}">
                    <i class="fas ${result.percentage >= 70 ? 'fa-trophy' : 'fa-redo'}"></i>
                    <h3>${result.percentage >= 70 ? 'مبروك! لقد نجحت في الاختبار' : 'تحتاج لمزيد من الدراسة'}</h3>
                </div>
                <div class="results-details">
                    <div class="score-display">
                        <span class="score">${result.totalScore}/${examData.maxScore}</span>
                        <span class="percentage">${result.percentage.toFixed(1)}%</span>
                    </div>
                    <div class="stats">
                        <div class="stat">
                            <i class="fas fa-check-circle"></i>
                            <span>${result.correctAnswers} إجابات صحيحة</span>
                        </div>
                        <div class="stat">
                            <i class="fas fa-times-circle"></i>
                            <span>${result.wrongAnswers} إجابات خاطئة</span>
                        </div>
                    </div>
                    
                    ${result.percentage >= 80 ? `
                        <div class="certificate-badge">
                            <i class="fas fa-award"></i>
                            <span>مستوى ممتاز! تستحق شهادة تميز</span>
                        </div>
                    ` : result.percentage >= 70 ? `
                        <div class="certificate-badge good">
                            <i class="fas fa-certificate"></i>
                            <span>مستوى جيد! تستحق شهادة إتمام</span>
                        </div>
                    ` : ''}
                    
                    <div class="answers-review">
                        <h4>مراجعة الإجابات:</h4>
                        ${examData.questions.map((q, idx) => {
                            const userAnswer = userAnswers[idx];
                            const isCorrect = userAnswer === q.correctAnswer;
                            const answerText = userAnswer !== null ? q.options[userAnswer] : 'لم يتم الإجابة';
                            const correctAnswerText = q.options[q.correctAnswer];
                            
                            return `
                                <div class="answer-item ${isCorrect ? 'correct' : 'incorrect'}">
                                    <div class="answer-question">سؤال ${idx + 1}: ${q.question}</div>
                                    <div class="answer-details">
                                        <span class="user-answer">إجابتك: ${answerText}</span>
                                        ${!isCorrect ? `<span class="correct-answer">الإجابة الصحيحة: ${correctAnswerText}</span>` : ''}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <div class="certificate-actions">
                        ${result.percentage >= 70 ? 
                            `<button id="getCertificate" class="btn btn-primary">
                                <i class="fas fa-certificate"></i> احصل على الشهادة
                            </button>` : 
                            '<button id="retryExam" class="btn btn-outline">أعد الاختبار</button>'
                        }
                        
                        ${result.percentage >= 70 ? `
                            
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        
        document.querySelector('.exam-footer').style.display = 'none';
        
        if (document.getElementById('getCertificate')) {
            document.getElementById('getCertificate').addEventListener('click', function() {
                generateCertificate(course, result, userEmail);
            });
        }
        
        // زر إعادة الاختبار
        if (document.getElementById('retryExam')) {
            document.getElementById('retryExam').addEventListener('click', function() {
                startExam();
            });
        }
        
        
        // إذا نجح في الاختبار، تعليم الفيديو كمكتمل
        if (result.percentage >= 70) {
            markVideoCompleted(courseId, videoId);
            // تحديث الأيقونة في القائمة
            const videoItem = document.querySelector(`.video-item[data-video-id="${videoId}"]`);
            if (videoItem) {
                videoItem.querySelector('i').className = 'fas fa-check-circle video-check';
            }
        }
    }
    
    // دالة لبدء الاختبار من جديد
    function startExam() {
        currentQuestion = 0;
        userAnswers = new Array(examData.questions.length).fill(null);
        document.querySelector('.exam-footer').style.display = 'flex';
        displayQuestion(currentQuestion);
    }
    
    // بدء الاختبار
    startExam();
    
    // أزرار التنقل
    document.getElementById('nextQuestion').addEventListener('click', function() {
        if (currentQuestion < examData.questions.length - 1) {
            currentQuestion++;
            displayQuestion(currentQuestion);
        }
    });
    
    document.getElementById('prevQuestion').addEventListener('click', function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            displayQuestion(currentQuestion);
        }
    });
    
    document.getElementById('submitExam').addEventListener('click', function() {
        displayResults();
    });
}
function isVideoCompleted(courseId, videoId) {
    try {
        const progress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
        return progress[courseId] && 
               progress[courseId].completedVideos && 
               progress[courseId].completedVideos.includes(videoId);
    } catch (error) {
        console.error('Error checking video completion:', error);
        return false;
    }
}

// دالة لتحديد الفيديو كمكتمل
function markVideoCompleted(courseId, videoId) {
    try {
        let progress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
        
        if (!progress[courseId]) {
            progress[courseId] = { completedVideos: [] };
        }
        
        if (!progress[courseId].completedVideos) {
            progress[courseId].completedVideos = [];
        }
        
        if (!progress[courseId].completedVideos.includes(videoId)) {
            progress[courseId].completedVideos.push(videoId);
            localStorage.setItem('courseProgress', JSON.stringify(progress));
            
            // تحديث التقدم في الواجهة
            updateProgressInUI(courseId, videoId);
            
            return true;
        }
        
        return false;
    } catch (error) {
        console.error('Error marking video as completed:', error);
        return false;
    }
}

// دالة لتحديث الواجهة بعد إكمال فيديو
function updateProgressInUI(courseId, videoId) {
    // تحديث الأيقونة في قائمة الفيديوهات
    const videoItem = document.querySelector(`.video-item[data-video-id="${videoId}"][data-course-id="${courseId}"]`);
    if (videoItem) {
        const icon = videoItem.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-check-circle video-check';
        }
    }
    
    // تحديث عدد الفيديوهات المكتملة في الكورس
    updateCourseProgressStats(courseId);
}

// دالة لتحديث إحصائيات التقدم
function updateCourseProgressStats(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    try {
        const progress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
        const courseProgress = progress[courseId];
        
        if (!courseProgress || !courseProgress.completedVideos) {
            return;
        }
        
        const completedCount = courseProgress.completedVideos.length;
        const totalVideos = getTotalVideosCount(courseId);
        const percentage = Math.round((completedCount / totalVideos) * 100);
        
        // تحديث مؤشر التقدم في الصفحة الرئيسية إذا كان موجوداً
        const courseCard = document.querySelector(`.course-card[data-course-id="${courseId}"]`);
        if (courseCard) {
            let progressIndicator = courseCard.querySelector('.progress-indicator');
            if (!progressIndicator) {
                progressIndicator = document.createElement('div');
                progressIndicator.className = 'progress-indicator';
                courseCard.querySelector('.course-content').appendChild(progressIndicator);
            }
            
            progressIndicator.innerHTML = `
                <div class="progress-text">${completedCount}/${totalVideos} مكتمل</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error updating progress stats:', error);
    }
}

// دالة للحصول على إجمالي عدد الفيديوهات في الكورس
function getTotalVideosCount(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course || !course.modules) return 0;
    
    let total = 0;
    course.modules.forEach(module => {
        if (module.videos) {
            total += module.videos.length;
        }
    });
    
    return total;
}

function loadProgress() {
    try {
        const progress = JSON.parse(localStorage.getItem('courseProgress') || '{}');
        
        courses.forEach(course => {
            if (progress[course.id]) {
                updateCourseProgressStats(course.id);
            }
        });
    } catch (error) {
        console.error('Error loading progress:', error);
    }
}

function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) {
        alert('الكورس غير موجود!');
        return;
    }
    
    // تحديث عنوان المودال
    document.getElementById('modalCourseTitle').textContent = course.title;
    
    // إظهار المودال
    const courseModal = document.getElementById('courseModal');
    if (!courseModal) {
        alert('عنصر المودال غير موجود!');
        return;
    }
    courseModal.style.display = 'block';
    
    // تعيين فهرس الكورس الحالي
    courseModal.dataset.currentCourse = courseId;
    
    // ملء الوحدات في الشريط الجانبي
    const modulesSidebar = document.getElementById('modulesSidebar');
    if (!modulesSidebar) {
        alert('شريط الوحدات غير موجود!');
        return;
    }
    
    modulesSidebar.innerHTML = '';
    
    // تحقق إذا كان للكورس وحدات
    if (!course.modules || course.modules.length === 0) {
        modulesSidebar.innerHTML = `
            <div class="no-modules">
                <i class="fas fa-exclamation-circle"></i>
                <p>لا توجد وحدات متاحة لهذا الكورس حالياً</p>
            </div>
        `;
        
        // إخفاء مشغل الفيديو
        document.getElementById('videoFrame').style.display = 'none';
        document.getElementById('videoTitle').textContent = 'لا توجد وحدات متاحة';
        document.getElementById('videoDesc').textContent = 'هذا الكورس لا يحتوي على وحدات تعليمية حالياً.';
        
        return;
    }
    
    // إنشاء وحدات الكورس
    course.modules.forEach((module, moduleIndex) => {
        const moduleElement = document.createElement('div');
        moduleElement.className = 'module';
        moduleElement.dataset.moduleIndex = moduleIndex;
        
        // حساب عدد الفيديوهات في الوحدة
        const videosCount = module.videos ? module.videos.length : 0;
        
        moduleElement.innerHTML = `
            <div class="module-header">
                <div class="module-title">
                    <i class="fas fa-folder"></i>
                    <span>${module.title}</span>
                    <span class="module-video-count">(${videosCount} فيديو)</span>
                </div>
                <i class="fas fa-chevron-down module-toggle"></i>
            </div>
            <div class="module-content">
                ${module.videos ? module.videos.map((video, videoIndex) => {
                    const isCompleted = isVideoCompleted(courseId, video.id);
                    return `
                        <div class="video-item ${isCompleted ? 'completed' : ''}" 
                             data-video-id="${video.id}" 
                             data-course-id="${courseId}"
                             data-module-index="${moduleIndex}"
                             data-video-index="${videoIndex}">
                            <div class="video-item-content">
                                <i class="fas ${isCompleted ? 'fa-check-circle completed' : 'fa-play-circle'}"></i>
                                <span class="video-title">${video.title}</span>
                                ${video.duration ? `<span class="video-duration">${video.duration}</span>` : ''}
                            </div>
                        </div>
                    `;
                }).join('') : '<p class="no-videos">لا توجد فيديوهات في هذه الوحدة</p>'}
            </div>
        `;
        
        modulesSidebar.appendChild(moduleElement);
    });
    
    // تفعيل فتح/إغلاق الوحدات
    document.querySelectorAll('.module-header').forEach(header => {
        header.addEventListener('click', function() {
            const moduleElement = this.parentElement;
            const moduleContent = this.nextElementSibling;
            const toggleIcon = this.querySelector('.module-toggle');
            
            moduleElement.classList.toggle('open');
            
            if (moduleElement.classList.contains('open')) {
                moduleContent.style.display = 'block';
                toggleIcon.style.transform = 'rotate(180deg)';
            } else {
                moduleContent.style.display = 'none';
                toggleIcon.style.transform = 'rotate(0deg)';
            }
        });
    });
    
    // تفعيل النقر على الفيديوهات
    document.querySelectorAll('.video-item').forEach(item => {
        item.addEventListener('click', function() {
            const videoId = this.dataset.videoId;
            const courseId = this.dataset.courseId;
            
            // إزالة النشط من جميع الفيديوهات
            document.querySelectorAll('.video-item').forEach(v => {
                v.classList.remove('active');
            });
            
            // إضافة النشط للفيديو الحالي
            this.classList.add('active');
            
            // تشغيل الفيديو
            playVideo(courseId, videoId);
        });
    });
    
    // تشغيل أول فيديو تلقائياً
    if (course.modules.length > 0 && 
        course.modules[0].videos && 
        course.modules[0].videos.length > 0) {
        
        // فتح أول وحدة
        const firstModule = document.querySelector('.module');
        if (firstModule) {
            firstModule.classList.add('open');
            const firstModuleContent = firstModule.querySelector('.module-content');
            if (firstModuleContent) {
                firstModuleContent.style.display = 'block';
                const toggleIcon = firstModule.querySelector('.module-toggle');
                if (toggleIcon) {
                    toggleIcon.style.transform = 'rotate(180deg)';
                }
            }
        }
        
        // تفعيل أول فيديو
        const firstVideoItem = document.querySelector('.video-item');
        if (firstVideoItem) {
            firstVideoItem.click();
        }
    }
}

