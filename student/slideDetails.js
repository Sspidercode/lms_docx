// Slide Details - Student Portal - All in English Only
const slideDetails = {
    1: {
        title: "Student Login Page",
        description: "Login page for students of Jagmohan Public School (JPS). Features email and password authentication with a modern design. Left side shows an illustration with a person working on a laptop displaying the school name, and right side contains the login form with email, password, and Remember Me checkbox.",
        features: [
            "Email and Password authentication",
            "Remember Me checkbox option",
            "Modern UI with gradient background",
            "School branding with JPS logo",
            "Illustration showing student working on laptop",
            "Pre-filled email example: student01@example.com"
        ]
    },
    2: {
        title: "Student Dashboard",
        description: "Main student dashboard showing comprehensive overview of academic activities. Displays welcome card with student name, class, and roll number. Features summary widgets for Attendance, Fees, and Notices. Shows weekly timetable and recent notices. Includes quiz progress chart.",
        features: [
            "Welcome card: Sujeet Yadav, Class: 1st (A), Roll No: 1",
            "Summary widgets: Attendance (--% This month), Fees (Not Paid, Last payment: N/A), Notices (1 Active notices)",
            "Weekly Timetable section with table",
            "Timetable columns: Day, Subject, Time, Teacher / Room",
            "Example periods: Friday (Games, 12:00-13:00, Ram Charan, Room 102), Monday (Art, 10:30-11:30, Ram Charan, Room B01), Wednesday (English, 11:00-12:00, Ram Charan, Room 101), Wednesday (Hindi, 12:00-13:00, Ram Charan, Room 102)",
            "Recent Notices section: Admission Open",
            "Quiz Progress section with bar chart (Percentage Score: 30%-100%)",
            "View All button for quiz progress"
        ]
    },
    3: {
        title: "My Timetable - View",
        description: "Student's personal timetable showing weekly schedule. Displays timetable grid from Monday to Saturday with time slots. Shows subject, teacher name, and room number for each scheduled period. Based on student's class and section.",
        features: [
            "Page subtitle: Your daily class schedule based on your class and section",
            "Class and Section display: Class: 1st — Section: A",
            "Timetable grid: Monday to Saturday columns",
            "Time slots: 08:00-09:00 to 01:00-02:00 (vertical rows)",
            "Period details show: Subject, Teacher name, Room number",
            "Example periods: Art (Ram Charan, B01 on Monday 10:30-11:30), English (Ram Charan, 101 on Wednesday 11:00-12:00), Hindi (Ram Charan, 102 on Wednesday 12:00-13:00), Games (Ram Charan, 102 on Friday 12:00-13:00)",
            "Empty slots marked with dash (-)",
            "Clean minimalist design with light grey borders"
        ]
    },
    4: {
        title: "My Attendance - Monthly View",
        description: "Student's monthly attendance view showing attendance status for each day. Displays student information, month selection, attendance summary cards (Total Days, Present, Absent, Attendance %), and detailed attendance table with date, day, status, in time, out time, and remarks.",
        features: [
            "Page subtitle: View your monthly attendance status",
            "Student information: Name: Sujeet Yadav — Class: 1st — Section: A",
            "Month selection dropdown (January 2026)",
            "Attendance Summary Cards: Total Days (31), Present (0), Absent (0), Attendance % (0%)",
            "Attendance Details Table",
            "Columns: Date, Day, Status, In Time, Out Time, Remarks",
            "Date range: 01-01-2026 to 14-01-2026 (visible)",
            "Status: Not Marked (grey button) for all visible dates",
            "In Time, Out Time, and Remarks columns empty",
            "Scrollable table with more records below"
        ]
    },
    5: {
        title: "My Results & Report Cards - List",
        description: "List of published exam results and report cards for the student. Shows term, exam date, percentage, result status (Pass/Fail), grade, and marksheet download option. Allows viewing and downloading marksheets.",
        features: [
            "Page subtitle: View published exam results and download marksheets",
            "Published Results section",
            "Results table",
            "Columns: Term, Exam Date, Percentage, Result, Grade, Marksheet",
            "Example result: 2nd Term (2025-2026), Exam Date: 27-12-2025, Percentage: 74.00%, Result: Pass (green button), Grade: B+, Marksheet: View Marksheet (purple button)",
            "Result status badges: Pass (green), Fail (red)",
            "Grade display format",
            "Marksheet download/view functionality"
        ]
    },
    6: {
        title: "My Marksheet - View",
        description: "Printable marksheet view showing complete student academic performance. Displays school header with logo, student profile, subject-wise marks for terminal exams (T1, T2, T3, T4), total marks, percentage, result, and promotion status. Includes print and download options.",
        features: [
            "Page subtitle: Printable marksheet for Jagmohan Public School",
            "Action buttons: Back to Results, Print Marksheet (with printer icon), Download Screenshot (with camera icon)",
            "School header: JAGMOHAN PUBLIC SCHOOL, Address: Mahrupur, Premapur, Jaunpur-222001, Contact: Phone No.: 9793466426, Website: www.jpsjaunpur.in, E-mail: info@jpsjaunpur.in",
            "Report type: PROGRESS REPORT - 2ND TERM, CONTINUOUS AND COMPREHENSIVE EVALUATION, Session: 2025-2026",
            "Student Profile: SUJEET YADAV, Father's Name: RAM RISHI YADAV, Sec: A, Class: 1st, Roll No.: 1",
            "Academic Performance table with subjects: ART, ENGLISH, GAMES, HINDI, MATHS, SCIENCE, SOCIAL SCIENCE",
            "Terminal exam scores: T1 (Written M.M./Obt.), T2 (Written M.M./Obt.), T3 (Written M.M./Obt.), T4 (Written M.M./Obt.)",
            "Total marks: 700 (Total Marks), 518 (Marks Obtained), Percentage: 74.00%, Result: PASS, Promoted to Class: 1st",
            "Signature lines: Examination Controller, Principal",
            "Bordered design with green and red lines"
        ]
    },
    7: {
        title: "Online Quizzes - List",
        description: "List of available online quizzes for the student. Shows quiz subject, duration, total marks, number of questions, max attempts, start/end times, status, and action buttons. Allows starting quizzes and viewing previous attempts.",
        features: [
            "Page subtitle: Take online quizzes and assessments for your subjects",
            "Quiz cards display",
            "Quiz information: Subject (Hindi), Duration (120 minutes), Total Marks (3.00), Questions (2), Max Attempts (10), Start (03 Jan 2026, 12:00 AM), End (03 Jan 2026, 11:59 PM)",
            "Status badge: Active (green rectangular label)",
            "Start Quiz button (purple) with play icon",
            "View Attempts button (white) with eye icon showing attempt count (3)",
            "Card-based layout with white background and shadow"
        ]
    },
    8: {
        title: "Quiz Details & Instructions",
        description: "Detailed view of a specific quiz showing quiz information, important instructions, and student's previous attempts. Displays quiz settings, description, duration, marks, questions count, max attempts, and list of all attempts with scores and status.",
        features: [
            "Page subtitle: Quiz Details & Instructions",
            "Back to Quizzes button",
            "Quiz Information section: Subject (Hindi), Class (1st), Section (A), Time Period (03 Jan 2026, 12:00 AM - 03 Jan 2026, 11:59 PM), Description, Duration (120 minutes), Total Marks (3.00), Questions (2), Max Attempts (10)",
            "Important Instructions section (blue box with i icon): 6 bullet points about quiz rules, timer, randomization, internet connection, and browser behavior",
            "Your Attempts section: Lists all previous attempts",
            "Attempt details: Date/Time, Score (marks/percentage), Status (Submitted - green button), View Result button",
            "Example attempts: Attempt #1 (31 Dec 2025, 03:43 PM, 3.00/3.00, 100.00%, Submitted), Attempt #2 (31 Dec 2025, 03:43 PM, 1.00/3.00, 33.33%, Submitted), Attempt #3 (31 Dec 2025, 03:41 PM, 1.00/3.00, 33.33%, Submitted)",
            "Attempts counter: Attempts: 3/10",
            "Start New Attempt button (purple) with play icon"
        ]
    },
    9: {
        title: "Quiz Result - View",
        description: "Detailed quiz result view showing student's score, marks breakdown, attempt details, and question-wise review. Displays correct/wrong/unanswered counts, duration, and detailed review of each question with selected answers and correct answers highlighted.",
        features: [
            "Page subtitle: Quiz Attempt Result",
            "Back to Quizzes button",
            "Your Score section: 100.00% (large green text), Marks Obtained: 3.00 / 3.00",
            "Score breakdown: 2 Correct (green checkmark), 0 Wrong (red X), 0 Unanswered (grey minus)",
            "Attempt Details: Started (31 Dec 2025, 03:43 PM), Submitted (31 Dec 2025, 03:44 PM), Duration (12 seconds)",
            "Question-wise Review section",
            "Question 1: What is the capital of India? (1.00 marks), Options: A. Delhi (selected, correct, green), B. Mumbai, C. Kolkata, D. Chennai, Correct badge (+1.00)",
            "Question 2: Which of the following are programming languages? (2.00 marks), Options: A. Python (selected, correct, green), B. HTML, C. JavaScript (selected, correct, green), D. CSS, Correct badge (+2.00)",
            "Color-coded answers: Green for correct, red for wrong"
        ]
    },
    10: {
        title: "Taking Quiz - Interface",
        description: "Active quiz taking interface showing quiz questions, answer options, question navigator, and timer. Displays current question, marks, negative marking info, randomized options, and submit quiz functionality.",
        features: [
            "Page subtitle: Quiz Attempt",
            "Back button and Submit Quiz button (green checkmark)",
            "Question Navigator sidebar (right side)",
            "Question numbers (1, 2) as buttons",
            "Legend: Answered (checkmark icon), Not Answered (circle icon)",
            "Time Remaining display (yellow button): --:--",
            "Question 1: Which of the following are programming languages? (2.00 marks), Negative marking: -0.50 for wrong answer, Options: C. JavaScript, D. CSS, B. HTML, A. Python (randomized order)",
            "Question 2: What is the capital of India? (1.00 marks), Options: D. Chennai, C. Kolkata, B. Mumbai, A. Delhi (randomized order)",
            "Radio buttons for single-select questions",
            "Checkboxes for multiple-select questions"
        ]
    },
    11: {
        title: "Classroom Videos - List",
        description: "List of classroom video lessons organized by subject. Shows video thumbnails, titles, descriptions, subject tags, upload dates, and open buttons. Allows filtering by subject and viewing video lessons.",
        features: [
            "Page subtitle: Video lessons for 1st",
            "Video count button: 2 Videos (red)",
            "Subject filters: All (2, purple), Art (0), English (0), Games (0), Hindi (2), Maths (0), Science (0), Social Science (0)",
            "Video cards with thumbnails",
            "Card 1: Hindi classes - Thumbnail (child's face, Hindi worksheet), Tag: Hindi (blue), Description: Hindi Worksheet for class 1..., Metadata: 3 days ago, Open button (red) with square icon",
            "Card 2: YouTube Video Description - Thumbnail (child's face, worksheet with checkboxes), Tag: Hindi (blue), Description: Hello dosto..., Metadata: 3 days ago, Open button (red) with square icon",
            "YouTube play button overlay on thumbnails",
            "Card-based layout with white background and shadow"
        ]
    },
    12: {
        title: "Classroom Files - List",
        description: "List of classroom study materials and files organized by subject. Shows file cards with file type icons, titles, descriptions, subject tags, file names, file types, file sizes, upload dates, and view/download buttons.",
        features: [
            "Page subtitle: Study materials for 1st",
            "File count button: 1 Files (purple)",
            "Subject filters: All (1), Art (0), English (0), Games (0), Hindi (1), Maths (0), Science (0), Social Science (0)",
            "File card: Excel File - Tag: Hindi (blue), File name: students (2).xlsx, File type: XLSX, File size: 51.54 KB, Description: Hello dosto..., Metadata: 3 days ago",
            "Action buttons: View (purple), Download (with download icon)",
            "XLSX file type icon",
            "Card-based layout with white background and shadow"
        ]
    },
    13: {
        title: "My Fees - Overview",
        description: "Student's fee overview page showing fee summary cards, pay upcoming months option, month-wise fee status, and month summary & receipts. Displays total assigned, total paid, pending amount, and months paid/total.",
        features: [
            "Page subtitle: View your month-wise fee status, payments and receipts",
            "Fee Summary Cards: Total Assigned (₹0.00), Total Paid (₹0.00, green), Pending Amount (₹0.00, red), Months (Paid/Total): 0/0",
            "Pay Upcoming Months section: Description, Select Upcoming Months button (purple)",
            "Month-wise Fee Status section: No fee ledger data found message (Hindi text: कृपया स्कूल एडमिन से संपर्क करें।)",
            "Month Summary & Receipts section: No fee payments recorded yet message",
            "Empty state messages for new accounts"
        ]
    },
    14: {
        title: "Pay Upcoming Months - Selection",
        description: "Page for selecting and paying upcoming months' fees in advance. Shows table of upcoming months (next 6) with total assigned, paid, pending amounts, and status. Allows selecting multiple months and paying online.",
        features: [
            "Page subtitle: Select upcoming months you want to pay in advance",
            "Back to My Fees button",
            "Upcoming Months table (Next 6)",
            "Columns: Checkbox, Month, Total Assigned, Paid, Pending, Status",
            "Months: Feb 2026 to Jul 2026",
            "Amounts: Total Assigned (₹5,800.00 for each), Paid (₹0.00 for each), Pending (₹5,800.00 for each)",
            "Status: Pending (red rectangular label) for all months",
            "Pay Selected Months Online button (purple)",
            "Checkbox selection for multiple months"
        ]
    },
    15: {
        title: "Notices - List",
        description: "List of school notices and announcements for students. Shows notice cards with notice text and dates. Displays important notices like exam dates, holidays, and events.",
        features: [
            "Page subtitle: View all school notices and announcements",
            "School Notices section",
            "Description: Important notices like exam dates, holidays and events can be shown here",
            "Notice cards with white background",
            "Example notice: Admission Open (Date: 29/12/2025)",
            "Card-based layout",
            "Empty state for no notices"
        ]
    },
    16: {
        title: "My Profile - View",
        description: "Student's personal profile page showing personal information, contact details, parents/guardian information, and address. Displays admission number, roll number, session, class, section, and all personal details in read-only format.",
        features: [
            "Page title: My Profile",
            "Profile picture placeholder with student name and class",
            "Upload Photo button (coming soon)",
            "Admission No: ADM20250001",
            "Roll No: 1",
            "Session: 2025-2026",
            "PROFILE INFORMATION: First Name (Sujeet), Last Name (Yadav), Gender (Male), Date of Birth (10-06-2020), Class (1st), Section (A)",
            "PARENTS / GUARDIAN: Father's Name (Ram Rishi Yadav), Mother's Name (Phoolmati Devi), Guardian Phone (7275537561)",
            "CONTACT INFO: Phone (9140685784), Email (student01@example.com)",
            "ADDRESS: Address (Greenwood apartment), City (Lucknow), State (Uttar Pradesh), PIN Code (226016)",
            "All fields in read-only format",
            "Scrollable content area"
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
