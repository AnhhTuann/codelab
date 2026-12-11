import type { Course, Lesson, UiLanguage } from '../types/codelab';

export interface UiDictionary {
  nav: {
    dashboard: string;
    exploreCourses: string;
    myLearning: string;
    practice: string;
    projects: string;
    achievements: string;
    settings: string;
    contentAdmin: string;
    profile: string;
    signIn: string;
    signOut: string;
    account: string;
    courses: string;
    workspace: string;
  };
  actions: {
    startLearning: string;
    exploreCourses: string;
    exploreCatalog: string;
    resumeLesson: string;
    courseSyllabus: string;
    openWorkspace: string;
    solveChallenge: string;
    viewMyLearning: string;
    browseAllCourses: string;
    runCode: string;
    submitAnswer: string;
    submitSolution: string;
    reset: string;
    copy: string;
    copied: string;
    hint: string;
    revealNextHint: string;
    previous: string;
    nextLesson: string;
    finishCourse: string;
    markCompleted: string;
    completed: string;
    saveChanges: string;
    saved: string;
    resetProgress: string;
    backToHome: string;
    returnToCourses: string;
    returnToDashboard: string;
    backToPractice: string;
    backToProjects: string;
  };
  landing: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    featuredCourses: string;
    learningPaths: string;
    featuredProjects: string;
    faqTitle: string;
  };
  dashboard: {
    title: string;
    dailyGoalLabel: string;
    greeting: string;
    subtitle: string;
    learningHours: string;
    weeklyGoalPrefix: string;
    lessonsCompleted: string;
    acrossEnrolled: string;
    activeCourses: string;
    inProgress: string;
    challengesSolved: string;
    availableSuffix: string;
    currentStreak: string;
    consistentStudy: string;
    continueLearning: string;
    nextUp: string;
    weeklyActivity: string;
    dailyChallenge: string;
    recentCourses: string;
    upcomingGoals: string;
    goalsSubtitle: string;
    addGoalPlaceholder: string;
    recentActivity: string;
    recommended: string;
  };
  courses: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allDifficulties: string;
    allLanguages: string;
    lessonsLabel: string;
    enrollNow: string;
    continueCourse: string;
    curriculum: string;
    objectives: string;
    prerequisites: string;
    skillsGained: string;
  };
  workspace: {
    syllabus: string;
    curriculumTitle: string;
    lessonTab: string;
    codeOutputTab: string;
    learningObjectives: string;
    commonMistakes: string;
    keyTakeaways: string;
    passedBanner: string;
    failedBanner: string;
    clientGradingNote: string;
    minRead: string;
  };
  settings: {
    title: string;
    heading: string;
    subheading: string;
    accountSection: string;
    displayName: string;
    emailAddress: string;
    learningTrack: string;
    bio: string;
    preferredLanguages: string;
    appearanceSection: string;
    interfaceLanguage: string;
    interfaceLanguageDesc: string;
    interfaceTheme: string;
    interfaceThemeDesc: string;
    editorFontSize: string;
    editorFontSizeDesc: string;
    dailyTarget: string;
    weeklyGoal: string;
    notificationsPrivacy: string;
    resetTitle: string;
    resetDesc: string;
  };
  auth: {
    signInTitle: string;
    registerTitle: string;
    resetTitle: string;
    demoBanner: string;
  };
  admin: {
    title: string;
    localNotice: string;
  };
  errors: {
    lessonNotFoundTitle: string;
    lessonNotFoundDesc: string;
    courseNotFoundTitle: string;
    courseNotFoundDesc: string;
    challengeNotFoundTitle: string;
    challengeNotFoundDesc: string;
    projectNotFoundTitle: string;
    projectNotFoundDesc: string;
    notFoundCode: string;
    notFoundTitle: string;
    notFoundDesc: string;
    storageQuotaWarning: string;
    unexpectedRunnerError: string;
  };
}

export const UI_DICTIONARY: Record<UiLanguage, UiDictionary> = {
  en: {
    nav: {
      dashboard: 'Dashboard',
      exploreCourses: 'Explore Courses',
      myLearning: 'My Learning',
      practice: 'Practice',
      projects: 'Projects',
      achievements: 'Achievements',
      settings: 'Settings',
      contentAdmin: 'Content Admin',
      profile: 'Profile',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      account: 'Account',
      courses: 'Courses',
      workspace: 'Workspace',
    },
    actions: {
      startLearning: 'Start Learning',
      exploreCourses: 'Explore Courses',
      exploreCatalog: 'Explore Catalog',
      resumeLesson: 'Resume Lesson',
      courseSyllabus: 'Course Syllabus',
      openWorkspace: 'Open Workspace',
      solveChallenge: 'Solve Challenge',
      viewMyLearning: 'View My Learning',
      browseAllCourses: 'Browse all courses',
      runCode: 'Run Code',
      submitAnswer: 'Submit Answer',
      submitSolution: 'Submit Solution',
      reset: 'Reset',
      copy: 'Copy',
      copied: 'Copied',
      hint: 'Hint',
      revealNextHint: 'Reveal Next Hint',
      previous: 'Previous',
      nextLesson: 'Next Lesson',
      finishCourse: 'Finish Course',
      markCompleted: 'Mark as Completed',
      completed: 'Completed',
      saveChanges: 'Save Changes',
      saved: 'Saved',
      resetProgress: 'Reset Progress',
      backToHome: 'Back to Home',
      returnToCourses: 'Return to Courses',
      returnToDashboard: 'Return to Dashboard',
      backToPractice: 'Back to Practice Center',
      backToProjects: 'Back to Project Library',
    },
    landing: {
      eyebrow: 'Interactive Programming Education',
      headline: 'Learn to Code. Build Your Future.',
      subtitle: 'Master software engineering through structured courses, real in-browser runtimes, automated test checks, and practical portfolio projects.',
      featuredCourses: 'Featured Courses',
      learningPaths: 'Structured Learning Paths',
      featuredProjects: 'Guided Portfolio Projects',
      faqTitle: 'Frequently Asked Questions',
    },
    dashboard: {
      title: 'Dashboard',
      dailyGoalLabel: 'Daily goal',
      greeting: 'Welcome back',
      subtitle: 'Pick up where you left off or tackle today’s coding challenge.',
      learningHours: 'Learning Hours',
      weeklyGoalPrefix: 'Weekly goal',
      lessonsCompleted: 'Lessons Completed',
      acrossEnrolled: 'Across enrolled tracks',
      activeCourses: 'Active Courses',
      inProgress: 'In progress',
      challengesSolved: 'Challenges Solved',
      availableSuffix: 'available',
      currentStreak: 'Current Streak',
      consistentStudy: 'Consistent study',
      continueLearning: 'Continue Learning',
      nextUp: 'Next up',
      weeklyActivity: 'Weekly Learning Activity',
      dailyChallenge: 'Daily Coding Challenge',
      recentCourses: 'Recently Accessed Courses',
      upcomingGoals: 'Upcoming Learning Goals',
      goalsSubtitle: 'Track weekly milestones across courses and projects.',
      addGoalPlaceholder: 'Add a learning goal...',
      recentActivity: 'Recent Activity',
      recommended: 'Recommended for You',
    },
    courses: {
      title: 'Explore Courses',
      subtitle: 'Structured tracks from fundamentals to full-stack engineering and computer science.',
      searchPlaceholder: 'Search courses, topics, or languages...',
      allCategories: 'All Categories',
      allDifficulties: 'All Levels',
      allLanguages: 'All Languages',
      lessonsLabel: 'lessons',
      enrollNow: 'Enroll & Start',
      continueCourse: 'Continue Learning',
      curriculum: 'Course Curriculum',
      objectives: 'What You Will Learn',
      prerequisites: 'Prerequisites',
      skillsGained: 'Skills Gained',
    },
    workspace: {
      syllabus: 'Syllabus',
      curriculumTitle: 'Course Curriculum',
      lessonTab: 'Lesson',
      codeOutputTab: 'Code & Output',
      learningObjectives: 'Learning Objectives',
      commonMistakes: 'Common Mistakes to Avoid',
      keyTakeaways: 'Key Takeaways',
      passedBanner: 'Exercise passed! Lesson marked as completed.',
      failedBanner: 'Some test cases did not pass yet. Inspect the Tests tab below for details.',
      clientGradingNote: 'Client-side sandbox check: verifies your solution in-browser; production grading uses remote server containers.',
      minRead: 'min read',
    },
    settings: {
      title: 'Settings',
      heading: 'Account & Learning Preferences',
      subheading: 'Customize your language, profile, preferred languages, study targets, theme, notifications, and privacy.',
      accountSection: 'Account Settings',
      displayName: 'Display Name',
      emailAddress: 'Email Address',
      learningTrack: 'Learning Goal / Track Focus',
      bio: 'Bio',
      preferredLanguages: 'Preferred Languages',
      appearanceSection: 'Appearance, Language & Study Targets',
      interfaceLanguage: 'Interface Language',
      interfaceLanguageDesc: 'Switch interface copy and course overviews between English and Vietnamese.',
      interfaceTheme: 'Interface Theme',
      interfaceThemeDesc: 'Choose Light, Dark, or follow your OS System preference.',
      editorFontSize: 'Editor Font Size',
      editorFontSizeDesc: 'Applies to JetBrains Mono inside lesson, practice, and project editors.',
      dailyTarget: 'Daily Learning Target',
      weeklyGoal: 'Weekly Study Goal',
      notificationsPrivacy: 'Notifications & Privacy',
      resetTitle: 'Reset Prototype Progress',
      resetDesc: 'Restore initial sample enrollments, completed lessons, submissions, and saved snippets.',
    },
    auth: {
      signInTitle: 'Sign in to CodeLab',
      registerTitle: 'Create your CodeLab account',
      resetTitle: 'Reset your password',
      demoBanner: 'Local Demo Authentication: Progress and profile settings are saved directly in your browser’s localStorage (passwords are never stored).',
    },
    admin: {
      title: 'Content Admin',
      localNotice: 'Local Prototype Admin Mode: Content edits persist only in this browser’s localStorage.',
    },
    errors: {
      lessonNotFoundTitle: 'Lesson not found',
      lessonNotFoundDesc: 'The requested lesson does not exist in this course.',
      courseNotFoundTitle: 'Course not found',
      courseNotFoundDesc: 'We could not locate this course in the catalog.',
      challengeNotFoundTitle: 'Challenge not found',
      challengeNotFoundDesc: 'We could not locate this coding challenge.',
      projectNotFoundTitle: 'Project not found',
      projectNotFoundDesc: 'We could not locate this project guide.',
      notFoundCode: '404 · Page Not Found',
      notFoundTitle: 'We couldn’t find that page',
      notFoundDesc: 'The route you visited does not exist or may have moved. Head back to your dashboard or browse our course catalog.',
      storageQuotaWarning: 'Browser storage limit reached—older submissions were pruned to preserve your current progress.',
      unexpectedRunnerError: 'Unexpected execution error occurred while running your code.',
    },
  },
  vi: {
    nav: {
      dashboard: 'Bảng điều khiển',
      exploreCourses: 'Khám phá khóa học',
      myLearning: 'Tiến độ của tôi',
      practice: 'Luyện tập',
      projects: 'Dự án thực hành',
      achievements: 'Thành tựu',
      settings: 'Cài đặt',
      contentAdmin: 'Quản trị nội dung',
      profile: 'Hồ sơ cá nhân',
      signIn: 'Đăng nhập',
      signOut: 'Đăng xuất',
      account: 'Tài khoản',
      courses: 'Khóa học',
      workspace: 'Không gian học',
    },
    actions: {
      startLearning: 'Bắt đầu học',
      exploreCourses: 'Khám phá khóa học',
      exploreCatalog: 'Xem danh mục khóa học',
      resumeLesson: 'Học tiếp bài trước',
      courseSyllabus: 'Giáo trình khóa học',
      openWorkspace: 'Mở không gian code',
      solveChallenge: 'Giải bài tập',
      viewMyLearning: 'Xem tiến độ học tập',
      browseAllCourses: 'Xem tất cả khóa học',
      runCode: 'Chạy mã',
      submitAnswer: 'Nộp bài',
      submitSolution: 'Nộp lời giải',
      reset: 'Đặt lại',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      hint: 'Gợi ý',
      revealNextHint: 'Xem gợi ý tiếp theo',
      previous: 'Bài trước',
      nextLesson: 'Bài tiếp theo',
      finishCourse: 'Hoàn thành khóa học',
      markCompleted: 'Đánh dấu hoàn thành',
      completed: 'Đã hoàn thành',
      saveChanges: 'Lưu thay đổi',
      saved: 'Đã lưu',
      resetProgress: 'Khôi phục dữ liệu mẫu',
      backToHome: 'Về trang chủ',
      returnToCourses: 'Quay lại khóa học',
      returnToDashboard: 'Về bảng điều khiển',
      backToPractice: 'Quay lại trung tâm luyện tập',
      backToProjects: 'Quay lại thư viện dự án',
    },
    landing: {
      eyebrow: 'Nền tảng học lập trình tương tác',
      headline: 'Học Lập Trình. Xây Dựng Tương Lai.',
      subtitle: 'Làm chủ kỹ thuật phần mềm qua các khóa học bài bản, trình biên dịch và runtime thực tế ngay trên trình duyệt, kiểm thử tự động và dự án portfolio.',
      featuredCourses: 'Khóa học nổi bật',
      learningPaths: 'Lộ trình học tập bài bản',
      featuredProjects: 'Dự án thực hành có hướng dẫn',
      faqTitle: 'Câu hỏi thường gặp',
    },
    dashboard: {
      title: 'Bảng điều khiển',
      dailyGoalLabel: 'Mục tiêu mỗi ngày',
      greeting: 'Chào mừng trở lại',
      subtitle: 'Tiếp tục bài học đang dở hoặc chinh phục thử thách lập trình hôm nay.',
      learningHours: 'Giờ học tập',
      weeklyGoalPrefix: 'Mục tiêu tuần',
      lessonsCompleted: 'Bài học đã xong',
      acrossEnrolled: 'Trên các lộ trình đã tham gia',
      activeCourses: 'Khóa học đang theo',
      inProgress: 'Đang học',
      challengesSolved: 'Bài tập đã giải',
      availableSuffix: 'bài có sẵn',
      currentStreak: 'Chuỗi ngày học',
      consistentStudy: 'Học tập đều đặn',
      continueLearning: 'Tiếp tục học',
      nextUp: 'Bài tiếp theo',
      weeklyActivity: 'Hoạt động học tập trong tuần',
      dailyChallenge: 'Thử thách lập trình hôm nay',
      recentCourses: 'Khóa học truy cập gần đây',
      upcomingGoals: 'Mục tiêu học tập sắp tới',
      goalsSubtitle: 'Theo dõi các cột mốc hàng tuần cho khóa học và dự án.',
      addGoalPlaceholder: 'Thêm mục tiêu học tập...',
      recentActivity: 'Hoạt động gần đây',
      recommended: 'Đề xuất cho bạn',
    },
    courses: {
      title: 'Khám phá khóa học',
      subtitle: 'Các lộ trình có cấu trúc từ lập trình cơ bản đến phát triển full-stack và khoa học máy tính.',
      searchPlaceholder: 'Tìm kiếm khóa học, chủ đề hoặc ngôn ngữ...',
      allCategories: 'Tất cả danh mục',
      allDifficulties: 'Tất cả trình độ',
      allLanguages: 'Tất cả ngôn ngữ',
      lessonsLabel: 'bài học',
      enrollNow: 'Đăng ký & Bắt đầu',
      continueCourse: 'Tiếp tục học',
      curriculum: 'Giáo trình khóa học',
      objectives: 'Bạn sẽ học được gì',
      prerequisites: 'Kiến thức tiên quyết',
      skillsGained: 'Kỹ năng đạt được',
    },
    workspace: {
      syllabus: 'Giáo trình',
      curriculumTitle: 'Nội dung khóa học',
      lessonTab: 'Bài học',
      codeOutputTab: 'Code & Kết quả',
      learningObjectives: 'Mục tiêu bài học',
      commonMistakes: 'Lỗi thường gặp cần tránh',
      keyTakeaways: 'Điểm cần ghi nhớ',
      passedBanner: 'Đạt tất cả kiểm thử! Bài học đã được đánh dấu hoàn thành.',
      failedBanner: 'Một số test case chưa đạt. Hãy kiểm tra tab Kiểm thử bên dưới để xem chi tiết.',
      clientGradingNote: 'Kiểm thử chạy trực tiếp trong sandbox trình duyệt; hệ thống chấm bài đa người dùng thực tế sử dụng container máy chủ tách biệt.',
      minRead: 'phút đọc',
    },
    settings: {
      title: 'Cài đặt',
      heading: 'Tài khoản & Tùy chọn học tập',
      subheading: 'Tùy chỉnh ngôn ngữ giao diện, hồ sơ cá nhân, mục tiêu học tập, giao diện sáng/tối và quyền riêng tư.',
      accountSection: 'Cài đặt tài khoản',
      displayName: 'Tên hiển thị',
      emailAddress: 'Địa chỉ Email',
      learningTrack: 'Mục tiêu / Lộ trình học',
      bio: 'Giới thiệu bản thân',
      preferredLanguages: 'Ngôn ngữ lập trình yêu thích',
      appearanceSection: 'Giao diện, Ngôn ngữ & Mục tiêu',
      interfaceLanguage: 'Ngôn ngữ giao diện',
      interfaceLanguageDesc: 'Chuyển đổi ngôn ngữ hiển thị giữa Tiếng Anh và Tiếng Việt.',
      interfaceTheme: 'Chủ đề giao diện',
      interfaceThemeDesc: 'Chọn Sáng (Light), Tối (Dark) hoặc theo cài đặt hệ thống.',
      editorFontSize: 'Cỡ chữ trình soạn thảo',
      editorFontSizeDesc: 'Áp dụng cho phông chữ JetBrains Mono trong toàn bộ trình soạn thảo code.',
      dailyTarget: 'Mục tiêu học mỗi ngày',
      weeklyGoal: 'Mục tiêu học mỗi tuần',
      notificationsPrivacy: 'Thông báo & Quyền riêng tư',
      resetTitle: 'Khôi phục dữ liệu mẫu',
      resetDesc: 'Đặt lại các khóa học đã đăng ký, bài học đã hoàn thành, lịch sử nộp bài và mã nguồn đã lưu.',
    },
    auth: {
      signInTitle: 'Đăng nhập CodeLab',
      registerTitle: 'Tạo tài khoản CodeLab',
      resetTitle: 'Đặt lại mật khẩu',
      demoBanner: 'Xác thực Demo cục bộ: Tiến độ và hồ sơ được lưu trong localStorage trình duyệt (mật khẩu không bao giờ được lưu trữ).',
    },
    admin: {
      title: 'Quản trị nội dung',
      localNotice: 'Chế độ Quản trị Cục bộ (Prototype): Mọi chỉnh sửa nội dung chỉ được lưu trên localStorage của trình duyệt này.',
    },
    errors: {
      lessonNotFoundTitle: 'Không tìm thấy bài học',
      lessonNotFoundDesc: 'Bài học bạn yêu cầu không tồn tại trong khóa học này.',
      courseNotFoundTitle: 'Không tìm thấy khóa học',
      courseNotFoundDesc: 'Không tìm thấy khóa học này trong danh mục.',
      challengeNotFoundTitle: 'Không tìm thấy thử thách',
      challengeNotFoundDesc: 'Không tìm thấy bài tập lập trình này.',
      projectNotFoundTitle: 'Không tìm thấy dự án',
      projectNotFoundDesc: 'Không tìm thấy hướng dẫn dự án này.',
      notFoundCode: '404 · Không tìm thấy trang',
      notFoundTitle: 'Không tìm thấy đường dẫn này',
      notFoundDesc: 'Trang bạn truy cập không tồn tại hoặc đã được di chuyển. Hãy quay về bảng điều khiển hoặc danh mục khóa học.',
      storageQuotaWarning: 'Đã chạm giới hạn bộ nhớ trình duyệt — các bài nộp cũ hơn đã được dọn bớt để bảo toàn tiến độ hiện tại.',
      unexpectedRunnerError: 'Đã xảy ra lỗi thực thi không mong muốn khi chạy mã nguồn.',
    },
  },
};

export interface CourseTextTranslation {
  title: string;
  shortDescription: string;
}

export const COURSE_TRANSLATIONS_VI: Record<string, CourseTextTranslation> = {
  'python-fundamentals': {
    title: 'Python Cơ Bản',
    shortDescription:
      'Xây dựng nền tảng vững chắc về cú pháp Python 3, biến, kiểu dữ liệu, câu lệnh điều kiện, vòng lặp, hàm, cấu trúc dữ liệu và xử lý lỗi.',
  },
  'html-css-essentials': {
    title: 'HTML & CSS Nền Tảng',
    shortDescription:
      'Làm chủ HTML5 ngữ nghĩa, biểu mẫu, CSS Box Model, Flexbox, CSS Grid, thiết kế đáp ứng (responsive) và hoàn thiện trang portfolio.',
  },
  'javascript-fundamentals': {
    title: 'JavaScript Cơ Bản',
    shortDescription:
      'Học JavaScript ES6+ từ cú pháp nền tảng đến biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm, mảng, đối tượng, DOM, sự kiện và bất đồng bộ.',
  },
  'javascript-advanced': {
    title: 'JavaScript Nâng Cao',
    shortDescription:
      'Đi sâu vào closure, chuỗi phương thức mảng (map, filter, reduce), Promise và xử lý lỗi trong kiến trúc ES2024.',
  },
  'typescript-fundamentals': {
    title: 'TypeScript Cơ Bản',
    shortDescription:
      'Bổ sung an toàn kiểu tĩnh cho JavaScript với interface, union types và thu hẹp kiểu (type narrowing).',
  },
  'react-development': {
    title: 'Phát Triển React',
    shortDescription:
      'Xây dựng giao diện người dùng hướng thành phần với functional components, props, state bất biến và hooks.',
  },
  'nextjs-full-stack': {
    title: 'Next.js Full Stack',
    shortDescription:
      'Kiến trúc định tuyến Server Components, API handlers và xác thực dữ liệu đầu vào với Next.js App Router.',
  },
  'nodejs-backend': {
    title: 'Node.js Backend',
    shortDescription:
      'Thiết kế REST API, middleware pipeline và xử lý tham số phân trang an toàn với Node.js.',
  },
  'sql-fundamentals': {
    title: 'SQL Cơ Bản',
    shortDescription:
      'Truy vấn cơ sở dữ liệu quan hệ với SELECT, lọc WHERE, tổng hợp và kết nối bảng JOIN trên SQLite thực tế.',
  },
  'git-github': {
    title: 'Git & GitHub',
    shortDescription:
      'Cộng tác hiệu quả với staging, commit, nhánh tính năng và quy trình Pull Request sạch sẽ.',
  },
  'c-programming': {
    title: 'Lập Trình C',
    shortDescription:
      'Hiểu bố cục bộ nhớ, con trỏ (pointers), struct và nền tảng lập trình hệ thống bằng C.',
  },
  'cpp-programming': {
    title: 'Lập Trình C++',
    shortDescription:
      'Làm chủ C++ hiện đại, lập trình hướng đối tượng, tham chiếu hằng và thư viện STL.',
  },
  'java-programming': {
    title: 'Lập Trình Java',
    shortDescription:
      'Xây dựng ứng dụng hướng đối tượng chặt chẽ với class, encapsulation và collections trong Java.',
  },
  'data-structures': {
    title: 'Cấu Trúc Dữ Liệu',
    shortDescription:
      'Làm chủ mảng, ngăn xếp (Stack), hàng đợi, bảng băm (Hash Map) và phân tích độ phức tạp Big-O.',
  },
  algorithms: {
    title: 'Giải Thuật',
    shortDescription:
      'Giải quyết bài toán tìm kiếm nhị phân, hai con trỏ, đệ quy và bảng băm từng bước rõ ràng.',
  },
};

export interface LessonTranslationVi {
  title: string;
  summary: string;
  instructions?: string;
  objectives?: string[];
  commonMistakes?: string[];
  hints?: string[];
}

export const LESSON_TRANSLATIONS_VI: Record<string, LessonTranslationVi> = {
  'py-1-0': {
    title: 'Giới thiệu về Python',
    summary: 'Python ưu tiên tính dễ đọc với thụt lề rõ ràng và thư viện chuẩn phong phú cho web, tự động hóa và dữ liệu.',
    instructions: 'Viết một dòng chú thích # ở dòng 1, sau đó in ra "Python 3" ở dòng đầu và kết quả 10 + 5 ở dòng thứ hai.',
  },
  'py-1-1': {
    title: 'Chương trình Python đầu tiên',
    summary: 'Mọi chương trình Python bắt đầu bằng việc đánh giá biểu thức và hiển thị kết quả qua hàm print().',
    instructions: 'Dùng print() để in chính xác chuỗi "Hello, Python!" ra màn hình terminal.',
  },
  'py-1-2': {
    title: 'Biến và Kiểu dữ liệu',
    summary: 'Biến lưu tham chiếu đến dữ liệu trong bộ nhớ — bao gồm chuỗi (str), số nguyên (int), số thực (float) và boolean (bool).',
    instructions: 'Khai báo name, age và favorite_language = "Python", sau đó in cả ba biến trên từng dòng riêng biệt.',
  },
  'py-1-3': {
    title: 'Toán tử trong Python',
    summary: 'Thực hiện phép toán số học (+, -, *, /, //, %), so sánh và logic boolean.',
  },
  'py-1-4': {
    title: 'Làm việc với Chuỗi & f-string',
    summary: 'Định dạng chuỗi động bằng f-string và chuẩn hóa dữ liệu văn bản với .strip(), .upper().',
  },
  'py-1-5': {
    title: 'Xử lý đầu vào từ input()',
    summary: 'Đọc dữ liệu từ input() và ép kiểu sang int() hoặc float() trước khi tính toán.',
  },
  'py-1-6': {
    title: 'Câu lệnh điều kiện (if / elif / else)',
    summary: 'Điều hướng luồng thực thi bằng biểu thức boolean theo thứ tự từ điều kiện chặt nhất.',
  },
  'py-1-7': {
    title: 'Vòng lặp for và range()',
    summary: 'Lặp qua dãy số bằng range(start, stop) và tính tổng cộng dồn một cách rõ ràng.',
  },
  'py-2-1': {
    title: 'Đếm bước với vòng lặp range()',
    summary: 'Vòng lặp for lặp qua khối lệnh thụt lề theo khoảng giá trị xác định.',
  },
  'py-2-1b': {
    title: 'Vòng lặp while & Điều kiện dừng',
    summary: 'Lặp cho đến khi điều kiện sai, luôn đảm bảo cập nhật biến đếm để tránh vòng lặp vô hạn.',
  },
  'py-2-2': {
    title: 'Xây dựng Hàm tái sử dụng (def)',
    summary: 'Đóng gói logic vào hàm có tên rõ ràng, tham số và giá trị trả về qua return.',
  },
  'py-3-1': {
    title: 'Danh sách (Lists) & Độ dài len()',
    summary: 'List lưu trữ tập hợp có thứ tự, hỗ trợ truy cập chỉ mục, thêm phần tử và cắt lát.',
  },
  'py-3-1b': {
    title: 'Từ điển (Dictionaries) & Tập hợp (Sets)',
    summary: 'Dictionary ánh xạ cặp key-value trong O(1); Set lưu trữ các phần tử duy nhất.',
  },
  'py-3-1c': {
    title: 'Xử lý ngoại lệ với try / except',
    summary: 'Bắt lỗi ValueError hoặc ZeroDivisionError an toàn để chương trình không bị dừng đột ngột.',
  },
  'py-3-2': {
    title: 'Dự án cuối khóa: Trình phân tích Bảng điểm',
    summary: 'Kết hợp vòng lặp, danh sách, hàm và xử lý trường hợp biên rỗng để tính thống kê điểm.',
  },
  'hc-1-0': {
    title: 'Giới thiệu về HTML',
    summary: 'HTML định nghĩa cây cấu trúc ngữ nghĩa của trang web bằng các thẻ mở và đóng lồng nhau.',
  },
  'hc-1-1': {
    title: 'Thẻ ngữ nghĩa HTML5 Landmarks',
    summary: 'Thẻ ngữ nghĩa như <header>, <main>, <article>, <footer> giúp trình duyệt và trình đọc màn hình hiểu bố cục trang.',
  },
  'hc-1-2': {
    title: 'Làm chủ CSS Box Model',
    summary: 'Mọi phần tử HTML là một hộp gồm content, padding, border và margin.',
  },
  'hc-2-1': {
    title: 'Căn chỉnh bố cục với Flexbox',
    summary: 'Flexbox tối ưu cho hàng điều hướng một chiều với display: flex, justify-content và gap.',
  },
  'hc-2-2': {
    title: 'Bố cục lưới CSS Grid',
    summary: 'CSS Grid kiểm soát bố cục hai chiều cho lưới thẻ và bảng điều khiển bằng repeat() và fr.',
  },
  'hc-2-4': {
    title: 'Dự án cuối khóa: Trang Portfolio Cá nhân',
    summary: 'Kết hợp thẻ ngữ nghĩa, thanh điều hướng Flexbox và lưới dự án CSS Grid.',
  },
  'jsf-1-0': {
    title: 'Giới thiệu về JavaScript',
    summary: 'JavaScript mang lại logic và tính tương tác cho trình duyệt với console.log() và câu lệnh tuần tự.',
  },
  'jsf-1-1': {
    title: 'Biến & Hằng số (const, let)',
    summary: 'Ưu tiên dùng const mặc định để tránh gán lại ngoài ý muốn và dùng template literal `${...}`.',
  },
  'jsf-1-2': {
    title: 'Rẽ nhánh điều kiện (if / else)',
    summary: 'So sánh chặt bằng === và xử lý các điều kiện biên rõ ràng ở đầu hàm.',
  },
  'jsf-1-3': {
    title: 'Vòng lặp (for, while & for...of)',
    summary: 'Duyệt qua từng phần tử mảng sạch sẽ bằng for...of mà không lo lệch chỉ mục.',
  },
  'jsf-3-4': {
    title: 'Dự án cuối khóa: Bộ xử lý Công việc Tương tác',
    summary: 'Kết hợp object, array methods và kiểm tra chia cho 0 để thống kê tiến độ công việc.',
  },
};

export function getCourseLocalized(course: Course, lang: UiLanguage): { title: string; shortDescription: string } {
  if (lang === 'vi' && COURSE_TRANSLATIONS_VI[course.id]) {
    return COURSE_TRANSLATIONS_VI[course.id];
  }
  return { title: course.title, shortDescription: course.shortDescription };
}

export function getLessonLocalized(lesson: Lesson, lang: UiLanguage): {
  title: string;
  summary: string;
  instructions: string;
} {
  const tr = lang === 'vi' ? LESSON_TRANSLATIONS_VI[lesson.id] : undefined;
  return {
    title: tr?.title ?? lesson.title,
    summary: tr?.summary ?? lesson.summary,
    instructions: tr?.instructions ?? lesson.exercise.instructions,
  };
}
