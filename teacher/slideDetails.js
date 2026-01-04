// Slide Details - Teacher Portal - All in English Only
const slideDetails = {
    1: {
        title: "Teacher / Staff Login Page",
        description: "Login page for teachers and staff members of Jagmohan Public School (JPS). Features email and password authentication with a modern design. Left side shows an illustration with a person working on a laptop displaying the school name, and right side contains the login form with email, password, and Remember Me checkbox.",
        features: [
            "Email and Password authentication",
            "Remember Me checkbox option",
            "Modern UI with gradient background",
            "School branding with JPS logo",
            "Illustration showing teacher working on laptop",
            "Pre-filled email example: emp001@yopmail.com"
        ]
    },
    2: {
        title: "Teacher Dashboard",
        description: "Main teacher dashboard showing comprehensive overview of teaching activities. Displays key statistics including My Students (71), My Classes (1), and Timetable Entries (4). Features today's schedule with weekly timetable view showing class periods, subjects, teachers, and room numbers.",
        features: [
            "Summary cards (My Students: 71, My Classes: 1, Timetable Entries: 4)",
            "Welcome message: Welcome Ram Charan!",
            "Today's Schedule section with calendar view",
            "Weekly timetable grid (Monday to Saturday)",
            "Time slots from 08:00-09:00 to 01:00-02:00",
            "Period details: Subject, Class-Section, Teacher name, Room number",
            "Example periods: Art (1st-A, Ram Charan, B01), English (1st-A, Ram Charan, 101)",
            "Clock In/Clock Out buttons in header",
            "Search functionality"
        ]
    },
    3: {
        title: "My Students - List",
        description: "Complete list of all students assigned to the teacher. Displays student information including Admission No, Name, Class ID, Section ID, and Status. Provides search and filter options to find specific students.",
        features: [
            "Search by admission no or name",
            "Filter and Reset buttons",
            "Student List table",
            "Columns: #, Admission No, Name, Class ID, Section ID, Status",
            "Status badges (Active)",
            "Example students: ADM20250507 (Prakash Raj), ADM0074-ADM0021 (Student 1st-S3-XX)",
            "Subtitle: Students from the classes assigned to you",
            "Scrollable table with pagination"
        ]
    },
    4: {
        title: "My Timetable - View",
        description: "Teacher's personal timetable showing weekly schedule. Displays timetable grid from Monday to Saturday with time slots. Shows subject, class-section, teacher name, and room number for each scheduled period. Includes Add Period button for adding new timetable entries.",
        features: [
            "Page subtitle: Period schedule for your classes",
            "Add Period button (blue) with plus icon",
            "Timetable Preview section",
            "Timetable grid: Monday to Saturday columns",
            "Time slots: 08:00-09:00 to 01:00-02:00 (vertical rows)",
            "Period details show: Subject, Class-Section, Teacher name, Room number",
            "Example periods: Art (1st-A, Ram Charan, B01 on Monday 10:30-11:30), English (1st-A, Ram Charan, 101 on Wednesday 11:00-12:00), Hindi (1st-A, Ram Charan, 102 on Wednesday 12:00-13:00), Games (1st-A, Ram Charan, 102 on Friday 12:00-13:00)",
            "Empty slots marked with dash (-)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    5: {
        title: "Classroom Management - Resources List",
        description: "List of classroom resources including files and videos organized by class and subject. Shows resource type (File/Video), title, uploaded by user, published status, and actions. Resources can be downloaded (files) or watched (videos). Teachers can view resources but cannot edit (View Only).",
        features: [
            "Page title: Classroom Management",
            "Section title: Classroom Resources",
            "Filter dropdown: All My Classes",
            "Pagination dropdown: 10 entries per page",
            "Search functionality",
            "Add Resource button (purple)",
            "Resources table",
            "Columns: #, Class, Subject, Type, Title, Resource, Published, Actions",
            "Type badges: File (blue button with file icon), Video (red button with play icon)",
            "Resource buttons: Download (blue, for files), Watch (red, for videos)",
            "Published status: Yes (green badge)",
            "Actions: View Only (read-only access for teachers)",
            "Examples: Excel File (File, Hindi), Hindi classes (Video, Hindi), YouTube Video Description (Video, Hindi)",
            "Table summary: Showing 1 to 3 of 3 entries"
        ]
    },
    6: {
        title: "Quiz Questions Management - List",
        description: "List of all quizzes assigned to the teacher's classes and subjects. Shows quiz title, class, section, subject, start/end times, duration, total marks, number of questions, status, and actions. Allows managing questions for each quiz.",
        features: [
            "Page subtitle: Manage questions for quizzes assigned to your classes and subjects",
            "Quizzes table",
            "Columns: #, Title, Class, Section, Subject, Start Time, Duration, Total Marks, Questions, Status, Actions",
            "Start Time display (31 Dec 2025, 12:00 AM)",
            "Duration in minutes (120 min)",
            "Questions count displayed as blue pill badge",
            "Status badges: Active (green pill)",
            "Manage Questions button (blue) with eye icon",
            "Example: Hindi quiz (1st, A, Hindi, 120 min, 3.00 marks, 2 questions, Active)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    7: {
        title: "Quiz Questions Management - Details View",
        description: "Detailed view of a specific quiz showing basic information, quiz settings, description, and list of questions. Allows managing questions for the quiz including adding, editing, deleting, and bulk importing questions.",
        features: [
            "Quiz Information section (Title: Hindi, Class: 1st, Section: A, Subject: Hindi, Duration: 120 minutes, Total Marks: 3.00)",
            "Quiz Settings (Start Time: 31 Dec 2025, 12:00 AM, End Time: 31 Dec 2025, 11:59 PM, Max Attempts: 3, Status: Active (Published))",
            "Description section",
            "Questions section (Questions (2))",
            "Bulk Import button (green) with upload icon",
            "Add Question button (blue) with plus icon",
            "Questions table (#, Question, Type, Marks, Negative, Actions)",
            "Question types: Mcq single, Mcq multiple",
            "Question examples: What is the capital of India? (Mcq single, 1.00 marks), Which of the following are programming languages? (Mcq multiple, 2.00 marks, -0.50 negative)",
            "Edit and Delete actions for questions",
            "Back to List button"
        ]
    },
    8: {
        title: "Bulk Import Questions - Modal",
        description: "Modal dialog for importing multiple quiz questions at once using Excel or CSV files. Provides instructions, required columns list, sample CSV download, and file upload functionality for bulk question import.",
        features: [
            "Modal title: Bulk Import Questions",
            "Information alert: Import multiple questions at once using Excel or CSV file",
            "Select File section with Browse button",
            "Supported formats: .xlsx, .xls, .csv (Max: 2MB)",
            "Required Columns section with detailed list",
            "Column requirements: question_type, question_text, question_image (optional), marks, negative_marks (optional), answer_explanation (optional), option_1, option_2, option_1_correct, option_2_correct, option_3-6 (optional)",
            "Download Sample CSV button with download icon",
            "Import Questions button (green) with upload icon",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    9: {
        title: "Add Question Form - Modal",
        description: "Modal form to add a new question to a quiz. Includes question type selection, question text, optional image URL, marks, negative marks, options (for MCQ), answer explanation, and correct answer selection.",
        features: [
            "Modal title: Add Question",
            "Question Type dropdown (required) - Select Type",
            "Question Text textarea (required)",
            "Question Image URL input (optional) - https://example.com/image.jpg",
            "Marks number input (required)",
            "Negative Marks number input (optional, default: 0)",
            "Options section (Required for MCQ, Minimum 2)",
            "Option A and B inputs with Correct checkboxes",
            "Add Option button to add more options",
            "Answer Explanation textarea (optional)",
            "Add Question button (blue)",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    10: {
        title: "Exam Questions Management - List",
        description: "List of all exams assigned to the teacher's classes and subjects. Shows exam title, class, section, subject, exam type, exam date, total marks, number of questions, status, and actions. Allows managing questions for each exam.",
        features: [
            "Page subtitle: Manage questions for exams assigned to your classes and subjects",
            "Exams table",
            "Columns: #, Title, Class, Section, Subject, Exam Type, Exam Date, Total Marks, Questions, Status, Actions",
            "Exam Type badges: Half yearly (blue pill)",
            "Exam Date display (03 Jan 2026)",
            "Questions count displayed as blue text/link",
            "Status badges: Draft (grey pill)",
            "Manage Questions button (blue) with eye icon",
            "Example: English exam (1st, A, English, Half yearly, 03 Jan 2026, 9.00 marks, 4 questions, Draft)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    11: {
        title: "Exam Questions Management - Details View",
        description: "Detailed view of a specific exam showing exam information, marks distribution, and list of questions. Allows managing questions for the exam including adding, editing, deleting, and bulk importing questions. Supports multiple question types: MCQ, Short Answer, Long Answer, True/False.",
        features: [
            "Exam Information section (Title: English, Exam Code: ENEXAM001, Exam Type: Half_yearly, Class: 1st, Section: A, Subject: English, Exam Date: 03 Jan 2026, Duration: 120 minutes)",
            "Marks Distribution (Total Marks: 9.00, Theory Marks: 70.00, Practical Marks: 30.00, Start Time: 09:00 AM, End Time: 12:00 PM, Status: Draft)",
            "Questions section (Questions (4))",
            "Bulk Import button (green) with upload icon",
            "Add Question button (blue) with plus icon",
            "Questions table (#, Question, Type, Section, Marks, Actions)",
            "Question types: Mcq, Short answer, Long answer, True false",
            "Question examples: What is the capital of India? (Mcq, Section A, 1.00 marks), Name two programming languages (Short answer, Section A, 2.00 marks), Explain OOP (Long answer, Section B, 5.00 marks), The Earth is round (True false, Section A, 1.00 marks)",
            "Edit and Delete actions for questions",
            "Back to List button"
        ]
    },
    12: {
        title: "Bulk Import Exam Questions - Modal",
        description: "Modal dialog for importing multiple exam questions at once using Excel or CSV files. Provides instructions, required columns list with section labels, sample CSV download, and file upload functionality for bulk question import.",
        features: [
            "Modal title: Bulk Import Questions",
            "Information alert: Import multiple questions at once using Excel or CSV file",
            "Select File section with Browse button",
            "Supported formats: .xlsx, .xls, .csv (Max: 2MB)",
            "Required Columns section with detailed list",
            "Column requirements: question_type (mcq, short_answer, long_answer, true_false), section_label (optional), question_text, question_image (optional), marks, negative_marks (optional), correct_answer (optional), answer_explanation (optional), option_1, option_2, option_1_correct, option_2_correct, option_3-6 (optional)",
            "Download Sample CSV button with download icon",
            "Import Questions button (green) with upload icon",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    13: {
        title: "Add Exam Question Form - Modal",
        description: "Modal form to add a new question to an exam. Includes question type selection, optional section label, question text, optional image URL, marks, negative marks, options (for MCQ), correct answer (for short/long answer), and answer explanation.",
        features: [
            "Modal title: Add Question",
            "Question Type dropdown (required) - Select Type",
            "Section Label input (optional) - e.g., A, B, C",
            "Question Text textarea (required)",
            "Question Image URL input (optional) - https://example.com/image.jpg",
            "Marks number input (required)",
            "Negative Marks number input (optional, default: 0)",
            "Options section (Required for MCQ, Minimum 2)",
            "Option A and B inputs with Correct checkboxes",
            "Add Option button to add more options",
            "Answer Explanation textarea (optional)",
            "Add Question button (blue)",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    14: {
        title: "Test Questions Management - List",
        description: "List of all tests assigned to the teacher's classes and subjects. Shows test title, class, section, subject, test type, test date, total marks, number of questions, status, and actions. Allows managing questions for each test.",
        features: [
            "Page subtitle: Manage questions for tests assigned to your classes and subjects",
            "Tests table",
            "Columns: #, Title, Class, Section, Subject, Test Type, Test Date, Total Marks, Questions, Status, Actions",
            "Test Type badges: Class test (blue pill)",
            "Test Date display (03 Jan 2026)",
            "Questions count displayed as blue pill badge",
            "Status badges: Scheduled (blue pill)",
            "Manage Questions button (blue) with eye icon",
            "Example: Test 01 (1st, A, Hindi, Class test, 03 Jan 2026, 9.00 marks, 4 questions, Scheduled)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    15: {
        title: "Test Questions Management - Details View",
        description: "Detailed view of a specific test showing test information, test details, instructions, and list of questions. Allows managing questions for the test including adding, editing, deleting, and bulk importing questions. Supports multiple question types.",
        features: [
            "Test Information section (Title: Test 01, Test Code: TEST01, Test Type: Class test, Class: 1st, Section: A, Subject: Hindi, Test Date: 03 Jan 2026, Duration: 120 minutes)",
            "Test Details section (Total Marks: 9.00, Start Time: 12:43 PM, End Time: 04:47 PM, Status: Scheduled (Draft), Instructions: Testing................)",
            "Questions section (Questions (4))",
            "Bulk Import button (green) with upload icon",
            "Add Question button (blue) with plus icon",
            "Questions table (#, Question, Type, Marks, Negative, Actions)",
            "Question types: Mcq, Short answer, Long answer, True false",
            "Question examples: What is the capital of India? (Mcq, 1.00 marks), Name two programming languages (Short answer, 2.00 marks), Explain OOP (Long answer, 5.00 marks), The Earth is round (True false, 1.00 marks)",
            "Edit and Delete actions for questions",
            "Back to List button"
        ]
    },
    16: {
        title: "Bulk Import Test Questions - Modal",
        description: "Modal dialog for importing multiple test questions at once using Excel or CSV files. Provides instructions, required columns list, sample CSV download, and file upload functionality for bulk question import.",
        features: [
            "Modal title: Bulk Import Questions",
            "Information alert: Import multiple questions at once using Excel or CSV file",
            "Select File section with Browse button",
            "Supported formats: .xlsx, .xls, .csv (Max: 2MB)",
            "Required Columns section with detailed list",
            "Column requirements: question_type, question_text, question_image (optional), marks, negative_marks (optional), correct_answer (optional), answer_explanation (optional), option_1, option_2, option_1_correct, option_2_correct, option_3-6 (optional)",
            "Download Sample CSV button with download icon",
            "Import Questions button (green) with upload icon",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    17: {
        title: "Add Test Question Form - Modal",
        description: "Modal form to add a new question to a test. Includes question type selection, question text, optional image URL, marks, negative marks, options (for MCQ), and answer explanation.",
        features: [
            "Modal title: Add Question",
            "Question Type dropdown (required) - Select Type",
            "Question Text textarea (required)",
            "Question Image URL input (optional) - https://example.com/image.jpg",
            "Marks number input (required)",
            "Negative Marks number input (optional, default: 0)",
            "Options section (Required for MCQ, Minimum 2)",
            "Option A and B inputs with Correct checkboxes",
            "Add Option button to add more options",
            "Answer Explanation textarea (optional)",
            "Add Question button (blue)",
            "Cancel button (grey)",
            "Close button (X) in top right"
        ]
    },
    18: {
        title: "Student Leaves Management - List",
        description: "List of all student leave records for students in the teacher's classes. Shows student name, leave type, start date, end date, status, and reason. Allows adding new student leaves and viewing existing leave records.",
        features: [
            "Page subtitle: Leave records for your students",
            "Add Student Leave button (blue) with plus icon",
            "Leaves table",
            "Columns: #, Student, Leave Type, Start Date, End Date, Status, Reason",
            "Leave Type: Half-Day Leave",
            "Status badges: Approved",
            "Example: Student 1st-S2-10 (Half-Day Leave, 03 Jan 2026, Approved, Reason: Fever)",
            "Date format: DD MMM YYYY",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    19: {
        title: "Add Student Leave Form",
        description: "Form to add a new student leave record. Requires selecting a student, leave type, start date, end date, and reason. Allows teachers to record leaves for students in their classes.",
        features: [
            "Page title: Add Student Leave",
            "Subtitle: Record a leave for one of your students",
            "New Leave section",
            "Student dropdown (required) - Select Student",
            "Leave Type dropdown (required) - Select Type",
            "Start Date picker (03/01/2026) with calendar icon",
            "End Date picker (03/01/2026) with calendar icon",
            "Reason textarea",
            "Save Leave button (blue) with floppy disk icon",
            "Cancel button (grey)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    20: {
        title: "My Payslips - View",
        description: "Teacher's salary payslips and payment history. Shows year selection, summary cards (Total Paid, Total Pending, Net Salary), and monthly payslips grid for the selected year. Displays payslip status and allows viewing/downloading payslips.",
        features: [
            "Page title: My Payslips",
            "Subtitle: View your salary payslips and payment history",
            "Breadcrumbs: Dashboard / Payslips",
            "Year selection dropdown (2025)",
            "Summary cards: Total Paid (₹0.00, 0 payslips), Total Pending (₹0.00, 0 payslips), Net Salary 2026 (₹0.00, 0 total payslips)",
            "Monthly Payslips section - 2026",
            "12 month cards (Jan-Dec) with month name and No payslip status",
            "Color-coded month cards (purple, pink, light blue, green, yellow/orange gradient, blue/green gradient, etc.)",
            "Each card shows month abbreviation, full month name, and No payslip with circle-minus icon",
            "Salary Overview section at bottom"
        ]
    },
    21: {
        title: "My Profile - View",
        description: "Teacher's personal profile page showing personal information, contact details, teaching summary, address, notes, and files/documents. Displays employee information, qualification, joining date, status, salary, and allows viewing/downloading documents.",
        features: [
            "Page title: My Profile",
            "Subtitle: View your personal information, contact details and teaching summary",
            "User card with initials (RC) in blue circle, Name: Ram Charan, Designation: Hindi Teacher, Employee #EP001",
            "Action buttons: Edit Profile (coming soon), Download ID Card",
            "Key Information section: Joining Date (03 Dec 2025), Qualification (Graduation), Status (Active), Salary (₹20,000), Account (emp001@yopmail.com), Logged in as Teacher",
            "Personal Details: Gender (Male), Date of Birth (10 Jun 1992), Phone (09140685784), Email (emp001@yopmail.com)",
            "Address: Street Address (Greenwood apartment), City (Lucknow), State (Uttar Pradesh)",
            "Notes section: Private (only you), Personal reminders feature placeholder",
            "Files / Documents section: Add File button, Document upload & management placeholder",
            "Example files: Appointment Letter.pdf, Qualification Certificates.zip, ID Proof.pdf (all with View links)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    }
};

// Function to get slide details or return default
function getSlideDetails(slideNumber) {
    return slideDetails[slideNumber] || {
        title: `Slide ${slideNumber}`,
        description: "Details for this slide will be added soon.",
        features: []
    };
}
