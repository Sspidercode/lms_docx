// Slide Details - All in English Only
const slideDetails = {
    1: {
        title: "Admin Login Page",
        description: "Admin login page for Jagmohan Public School (JPS). Features email and password authentication with a modern design. Left side shows an illustration with school branding, and right side contains the login form with email, password, and Remember Me checkbox.",
        features: [
            "Email and Password authentication",
            "Remember Me checkbox option",
            "Modern UI with gradient background",
            "School branding with JPS logo",
            "Illustration showing school identity"
        ]
    },
    2: {
        title: "Admin Dashboard",
        description: "Main admin dashboard showing comprehensive overview of the school management system. Displays key statistics including total students (504), teachers (151), classes (12), and sections (15). Features fees collection chart with monthly data and financial summaries.",
        features: [
            "Quick statistics cards (Students, Teachers, Classes, Sections)",
            "Fees collection bar chart (Jan-Dec monthly data)",
            "Financial summaries (Today, This Month, Total)",
            "Event Calendar section",
            "Recent Activities section",
            "Global search functionality"
        ]
    },
    3: {
        title: "Teachers Management - List",
        description: "Complete list of all teachers in the system. Displays teacher information including Employee No, Name, Phone, Email, Designation, and Status. Provides search, filter, and management options for teachers.",
        features: [
            "Search by name, email or employee number",
            "Filter by status (All Status dropdown)",
            "Attendance & Activity button",
            "Add Teacher button",
            "Edit and Delete actions for each teacher",
            "Table with pagination"
        ]
    },
    4: {
        title: "Add Teacher Form",
        description: "Form to add a new teacher to the system. Includes all required fields for teacher registration including personal details, contact information, academic qualifications, employment details, and address.",
        features: [
            "Employee No (required)",
            "Personal details (First Name, Last Name, Gender, DOB)",
            "Contact information (Phone, Email)",
            "Login credentials (Email, Password)",
            "Academic details (Designation, Qualification)",
            "Employment details (Joining Date, Salary, Status)",
            "Address fields (Address, City, State)",
            "Create Teacher button"
        ]
    },
    5: {
        title: "Edit Teacher Form",
        description: "Form to edit existing teacher information. All fields are pre-filled with current teacher data. Admin can update any information including optional password change.",
        features: [
            "Pre-filled form with existing teacher data",
            "Employee No (read-only identifier)",
            "Update personal and contact information",
            "Optional password change field",
            "Update employment and academic details",
            "Update Teacher button",
            "Back to List navigation"
        ]
    },
    6: {
        title: "Students Management - List",
        description: "Complete list of all students with comprehensive details. Shows student name, parent/guardian name, admission number, class, section, phone, fee status, and current status. Provides multiple management options.",
        features: [
            "Search by name or admission number",
            "Filter by Status, Class, and Section",
            "Add Student button",
            "Export Excel and Import Excel buttons",
            "Edit, Delete, Result, and Fees action buttons",
            "Student profile icons and details",
            "Fee status indicators (Paid/Pending)"
        ]
    },
    7: {
        title: "Add Student Form",
        description: "Comprehensive form to add a new student. Includes personal details, academic information, transport details, parent/guardian information, contact details, address, and optional services like transport/library fees.",
        features: [
            "Personal details (First Name, Last Name, Gender, DOB)",
            "Academic details (Class, Section, Session Year)",
            "Transport distance input (for fee calculation)",
            "Parent/Guardian details (Father, Mother, Guardian Phone)",
            "Contact information (Student Phone, Email, Password)",
            "Address details (Address, City, State, PIN Code)",
            "Status selection and Photo upload",
            "Optional Services checkbox (Transport/Library)",
            "Auto-generated Admission No and Roll No",
            "Create Student button"
        ]
    },
    8: {
        title: "Parents Management - List",
        description: "List of all parents in the system. Shows parent name, relation to student, phone, email, and linked students. Allows search, filter, and management of parent records.",
        features: [
            "Search by name, phone or email",
            "Filter and Reset buttons",
            "Add Parent button",
            "Parent details table",
            "View linked students for each parent",
            "Edit and Delete actions",
            "Parent-student relationship display"
        ]
    },
    9: {
        title: "Add Parent Form",
        description: "Form to add a new parent to the system. Includes personal details, contact information, login credentials, address, and the ability to link the parent with one or multiple students.",
        features: [
            "Personal details (First Name, Last Name)",
            "Contact information (Phone, Email)",
            "Relation dropdown (father, mother, guardian)",
            "Login credentials (Email, Password)",
            "Address details (City, State, Address)",
            "Link Students field (multi-select with Ctrl/Cmd)",
            "Save Parent and Cancel buttons",
            "Back to List navigation"
        ]
    },
    10: {
        title: "Salary Heads Management - List",
        description: "List of all salary components (earnings and deductions). Shows different categories like Fixed Earning (Basic Salary, HRA, DA, etc.) and Performance Earning (Teaching Period, Exam Duty, etc.) with codes, types, and percentages.",
        features: [
            "Salary components table",
            "Earnings section (Fixed & Performance)",
            "Deductions section",
            "Category tags (Fixed Earning, Performance Earning)",
            "Type tags (Taxable)",
            "Percentage indicators",
            "Default percentage values",
            "Status indicators (Active)",
            "Add Salary Head button",
            "Edit action for each component"
        ]
    },
    11: {
        title: "Add Salary Head Form",
        description: "Form to add a new salary head component. Allows defining name, code, type, category, calculation type (percentage of Basic Salary), taxable status, sort order, description, and active status.",
        features: [
            "Name field (required)",
            "Code field (required, uppercase, no spaces)",
            "Type dropdown (required)",
            "Category dropdown (required)",
            "Calculation Type toggle (Percentage of Basic Salary)",
            "Taxable toggle (for earnings only)",
            "Sort Order field",
            "Description textarea",
            "Active toggle",
            "Create Salary Head button"
        ]
    },
    12: {
        title: "Staff Salaries Dashboard",
        description: "Overview dashboard for staff salaries showing summary statistics and salary records. Displays total salaries, paid amounts, pending amounts, and net salary. Includes filtering and bulk operations.",
        features: [
            "Summary cards (Total Salaries, Total Paid, Total Pending, Net Salary)",
            "Filter by Staff, Month, Year, Status",
            "Search by Name or Employee No",
            "Reports button",
            "Bulk Generate button",
            "Export button",
            "Add Salary button",
            "Salary records table with detailed breakdown",
            "Status badges (Paid/Pending)",
            "Action icons (View, Edit, Print, Delete)"
        ]
    },
    13: {
        title: "Bulk Generate Salaries Modal",
        description: "Modal dialog for bulk salary generation. Allows admin to generate salary records for all active staff members for a selected month and year. Includes option to use base salary from staff profile.",
        features: [
            "Month dropdown selection",
            "Year input field",
            "Use base salary from staff profile checkbox",
            "Information alert about bulk generation",
            "Generate Salaries button",
            "Cancel button"
        ]
    },
    14: {
        title: "Add Staff Salary Form",
        description: "Comprehensive form to add staff salary with detailed breakdown. Includes Fixed Earnings (Basic Salary, HRA, DA, Medical, Special, Transport, Academic, Grade Pay) and Performance/Variable Earnings sections.",
        features: [
            "Staff Member selection (required)",
            "Month and Year selection",
            "Fixed Earnings section with calculate buttons",
            "Basic Salary input",
            "Allowances with percentage calculation (HRA 40%, DA 10%)",
            "Performance/Variable Earnings section",
            "Deductions section",
            "Net Salary calculation",
            "Save Salary button"
        ]
    },
    15: {
        title: "Payroll Reports & Analytics",
        description: "Comprehensive payroll statistics and analytics dashboard. Shows monthly payroll data for last 12 months, yearly summary, and top earners list with paid vs pending breakdown.",
        features: [
            "Monthly Payroll Statistics table (Last 12 Months)",
            "Yearly Summary table",
            "Top Earners (Paid Salaries) table",
            "Total Records, Paid, Pending counts",
            "Paid Amount, Pending Amount, Total Amount",
            "Status badges (Paid/Pending)",
            "Rank, Staff Name, Employee No display",
            "Total Earned and Average Salary calculations"
        ]
    },
    16: {
        title: "Offer Letters Management - List",
        description: "List of all offer letters issued to candidates. Shows offer number, candidate name, designation, email, joining date, gross salary, status, and conversion status. Allows management of offer letters.",
        features: [
            "Search by Name, Email, Offer No, Designation",
            "Filter by Status",
            "Create Offer Letter button",
            "Offer Letter table",
            "Offer Number display",
            "Candidate conversion status (Converted to Teacher)",
            "Status badges (Accepted)",
            "Action icons (View, Download, Edit, Delete)"
        ]
    },
    17: {
        title: "Create Offer Letter Form",
        description: "Form to create a new offer letter for candidates. Supports both new external candidates and existing staff. Includes candidate information, job details, employment type, and joining date.",
        features: [
            "Offer Letter Number (auto-generated)",
            "Status dropdown (Draft)",
            "Candidate Type selection (New Candidate/Existing Staff)",
            "Candidate Information fields (Name, Email, Phone, Address)",
            "Job Details (Designation, Department, Employment Type)",
            "Joining Date and Valid Until date fields",
            "Create Offer Letter button"
        ]
    },
    18: {
        title: "Classes Management - List",
        description: "List of all academic classes in the system. Shows class name, code, and description. Allows adding, editing, and deleting classes.",
        features: [
            "Add Class button",
            "Classes table with Name, Code, Description",
            "Edit and Delete actions",
            "Class codes (CL10TH, CL11TH, FIRST_CLASS, etc.)",
            "Class descriptions"
        ]
    },
    19: {
        title: "Add Class Form",
        description: "Simple form to add a new academic class. Requires class name, optional code, and optional description.",
        features: [
            "Name field (required)",
            "Code field (optional)",
            "Description field (optional)",
            "Save and Cancel buttons"
        ]
    },
    20: {
        title: "Sections Management - List",
        description: "List of all class sections. Shows section number, associated class, and section name (A, B, etc.). Allows adding, editing, and deleting sections.",
        features: [
            "Add Section button",
            "Sections table (#, Class, Name, Actions)",
            "Section names (A, B)",
            "Class association",
            "Edit and Delete actions"
        ]
    },
    21: {
        title: "Add Section Form",
        description: "Form to add a new section to a class. Requires selecting a class and entering a section name.",
        features: [
            "Class dropdown (Select Class)",
            "Section Name input field",
            "Save and Cancel buttons"
        ]
    },
    22: {
        title: "Subjects Management - List",
        description: "List of all subjects taught in the school. Shows subject name, associated class, and subject code. Allows adding, editing, and deleting subjects.",
        features: [
            "Add Subject button",
            "Subjects table (#, Class, Name, Code, Actions)",
            "Subject codes (ART01, EN01, HI01, MATH01, etc.)",
            "Class-wise subject organization",
            "Edit and Delete actions"
        ]
    },
    23: {
        title: "Add Subjects Form",
        description: "Form to add multiple subjects for the same class at once. Allows entering subject name and optional code for each subject, with ability to add more subject fields.",
        features: [
            "Class dropdown selection",
            "Multiple subject entry fields",
            "Subject Name input",
            "Code input (optional)",
            "Add More Subject button",
            "Save All and Cancel buttons"
        ]
    },
    24: {
        title: "Fee Categories Management - List",
        description: "List of all fee categories (Tuition, Transport, Library, Exam, etc.). Shows category code, name, optional/mandatory status, and description. Allows managing fee categories.",
        features: [
            "Add Category button",
            "Categories table (Code, Name, Optional?, Description, Actions)",
            "Optional status badges (Mandatory/Optional)",
            "Category codes (TUITION, TRANSPORT, HOSTEL, etc.)",
            "Edit and Delete actions"
        ]
    },
    25: {
        title: "Add Fee Category Form",
        description: "Form to add a new fee category. Requires code and name, with optional service checkbox for Transport/Library, and description field.",
        features: [
            "Code field (e.g. TUITION)",
            "Name field",
            "Optional Service checkbox (Transport/Library)",
            "Description textarea",
            "Create button",
            "Back to List button"
        ]
    },
    26: {
        title: "Class Fee Mappings - List",
        description: "List showing default fee amounts per class and category. Displays class, category, default amount, frequency, and allows adding/updating mappings.",
        features: [
            "Add/Update Mapping button",
            "Mappings table (Class, Category, Default Amount, Frequency, Actions)",
            "Class-wise fee structure",
            "Default amounts for each category",
            "Frequency display (Monthly)",
            "Delete action for each mapping"
        ]
    },
    27: {
        title: "Map Fee Categories to Class Form",
        description: "Form to map fee categories to a specific class with default amounts and frequency. Shows all available fee categories with editable amount fields.",
        features: [
            "Class dropdown selection",
            "Fee Categories table",
            "Default Amount input for each category",
            "Frequency dropdown (Monthly)",
            "Save Mapping button",
            "Back to List button"
        ]
    },
    28: {
        title: "Transport Fee Slabs - List",
        description: "List of transport fee slabs based on distance ranges. Shows class, minimum km, maximum km, and amount per month. Allows managing distance-based transport fees.",
        features: [
            "Add Slab button",
            "Slab List table (#, Class, Min Km, Max Km, Amount/Month, Actions)",
            "Distance-based fee structure",
            "Edit and Delete actions"
        ]
    },
    29: {
        title: "Add Transport Fee Slab Form",
        description: "Form to add a new transport fee slab. Allows setting distance range (min-max km) and monthly amount. Can be applied to specific class or all classes.",
        features: [
            "Category field (Transport - read-only)",
            "Class dropdown (optional, All Classes default)",
            "Min Km field (required)",
            "Max Km field (optional, blank for no upper limit)",
            "Amount/Month field (required)",
            "Create Slab button",
            "Back to Slabs button"
        ]
    },
    30: {
        title: "Fee Collection Form",
        description: "Form to collect fees from students. Allows selecting class, student, months (multi-select), category, frequency, and applying discounts. Includes calculate functionality.",
        features: [
            "Class dropdown selection",
            "Student dropdown selection",
            "Months multi-select (all 12 months)",
            "Category input field",
            "Frequency dropdown (Monthly)",
            "Discount Type dropdown (None)",
            "Discount Value input",
            "Calculate button"
        ]
    },
    31: {
        title: "Fee Collection Form - Calculated",
        description: "Fee collection form with calculated fee details displayed. Shows base amount, previous pending, discount, and total payable. Includes payment details section.",
        features: [
            "Class and Student selection",
            "Category multi-select",
            "Frequency and Months selection",
            "Calculated Fee Details section",
            "Base Amount, Previous Pending, Discount, Total Payable",
            "Payment Details (Paid Amount, Payment Method, Reference)",
            "Confirm & Collect button"
        ]
    },
    32: {
        title: "Fee Collections - List",
        description: "List of all fee collections made. Shows student, receipt number, base amount, total payable, paid, pending amounts, status, and payment date. Allows viewing receipts.",
        features: [
            "Fee Collections table",
            "Receipt numbers",
            "Base Amount, Total Payable, Paid, Pending columns",
            "Status badges (Paid)",
            "Paid At timestamp",
            "Receipt button for each collection",
            "Search and filter options"
        ]
    },
    33: {
        title: "Fee Reports",
        description: "Comprehensive fee reports dashboard. Shows total collected and total pending amounts. Displays recent collections with detailed information.",
        features: [
            "Summary cards (Total Collected, Total Pending)",
            "Recent Collections table",
            "Student, Receipt, Paid, Pending columns",
            "Status badges (Paid)",
            "Paid At timestamps",
            "Financial overview"
        ]
    },
    34: {
        title: "Student Attendance - Monthly View",
        description: "Monthly attendance grid for students. Shows attendance status (A/P) for each day of the month. Allows toggling between Absent and Present for each student on each day.",
        features: [
            "Filter by Class, Section, Month",
            "Monthly attendance grid",
            "Date headers (01-31 with day names)",
            "Student list with Roll Numbers",
            "A/P toggle for each day",
            "Default Absent (A) status",
            "Current day highlighting",
            "Click to toggle attendance status"
        ]
    },
    35: {
        title: "Attendance & Activity - Teacher/Staff",
        description: "Live status of all teachers and staff showing clock-in/clock-out times and duration. Displays today's attendance summary with filtering options and monthly export functionality.",
        features: [
            "Today's Attendance Summary table",
            "Filter by Teacher name and Date",
            "Teacher/Staff, Designation columns",
            "Clock-in, Clock-out, Duration columns",
            "Status column (No session)",
            "Monthly Export section",
            "Export Excel button",
            "Month, Year, Teacher filters for export"
        ]
    },
    36: {
        title: "Leaves Management - List",
        description: "List of all leave applications from staff and teachers. Shows teacher name, leave type, dates, number of days, status, and actions. Allows filtering and management.",
        features: [
            "Add Leave button",
            "Filter by Status, Teacher, Leave Type, Date Range",
            "Leave List table",
            "Teacher, Type, Dates, Days columns",
            "Status badges (Rejected, Pending, Approved)",
            "Edit and Delete actions",
            "Filter and Reset buttons"
        ]
    },
    37: {
        title: "Exams (Offline) - List",
        description: "List of all offline exams. Shows exam title, type, class, section, subject, date, total marks, and status. Allows adding, editing, and managing exams.",
        features: [
            "Add Exam button",
            "Search by title or code",
            "Filter by Class and Type",
            "Exams table",
            "Type badges (Half yearly)",
            "Status badges (Draft)",
            "Action icons (View, Edit, Publish, Delete)"
        ]
    },
    38: {
        title: "Add Exam (Offline) Form",
        description: "Comprehensive form to create a new offline exam. Includes exam details, academic information, date/time settings, marks, status, and instructions.",
        features: [
            "Exam Title (required)",
            "Exam Code (optional)",
            "Exam Type dropdown (required)",
            "Academic Year (required)",
            "Class, Section, Subject selection",
            "Exam Date, Start Time, End Time",
            "Duration in minutes",
            "Total Marks, Theory Marks, Practical Marks",
            "Status dropdown (Draft)",
            "Instructions and General Instructions textareas",
            "Create Exam and Cancel buttons"
        ]
    },
    39: {
        title: "Tests (Offline) - List",
        description: "List of all offline tests. Currently shows empty state with no tests found. Allows adding new tests with search and filter options.",
        features: [
            "Add Test button",
            "Search by title or code",
            "Filter by Class and Type",
            "Tests table structure",
            "Empty state message (No tests found)",
            "Table columns: #, Title, Type, Class, Section, Subject, Date, Total Marks, Status, Actions"
        ]
    },
    40: {
        title: "Add Test (Offline) Form",
        description: "Form to create a new offline test. Similar to exam form but for tests. Includes test details, academic information, date/time, marks, and status.",
        features: [
            "Test Title (required)",
            "Test Code (optional)",
            "Test Type dropdown (required)",
            "Academic Year (required)",
            "Class, Section, Subject selection",
            "Test Date, Start Time, End Time",
            "Duration in minutes",
            "Total Marks (required)",
            "Status dropdown (Draft)",
            "Instructions textarea",
            "Create Test and Cancel buttons"
        ]
    },
    41: {
        title: "Quizzes (Online) - List",
        description: "List of all online quizzes. Shows quiz title, class, section, subject, start/end times, duration, total marks, number of students, status, and actions.",
        features: [
            "Add Quiz button",
            "Search by title or code",
            "Filter by Class and Status",
            "Quizzes table",
            "Start Time and End Time display",
            "Duration in minutes",
            "Students count button",
            "Status badges (Active)",
            "Action icons (View, Edit, Manage Questions/Duplicate, Delete)"
        ]
    },
    42: {
        title: "Add Quiz (Online) Form",
        description: "Comprehensive form to create a new online quiz. Includes quiz details, academic information, timing, marks, attempts, and various quiz settings like randomization and negative marking.",
        features: [
            "Quiz Title (required)",
            "Quiz Code (optional)",
            "Class, Section, Subject selection",
            "Academic Year (required)",
            "Description textarea",
            "Start Time and End Time (required)",
            "Duration in minutes (required)",
            "Total Marks (required)",
            "Max Attempts (required, default 1)",
            "Status dropdown (Draft)",
            "Settings checkboxes (Randomize Questions, Show Result Immediately, Enable Negative Marking, Randomize Options, Show Leaderboard)",
            "Negative Mark Percentage field",
            "Create Quiz and Cancel buttons"
        ]
    },
    43: {
        title: "Student Attempts - Quiz",
        description: "Detailed view of student attempts for a specific quiz. Shows quiz details, summary statistics, and individual student performance with attempt counts, scores, and status.",
        features: [
            "Quiz Details card (Class, Section, Duration, Total Marks, Start/End Time)",
            "Summary cards (Students Attempted, Total Attempts, Average Score, Total Correct Answers)",
            "Student Attempts table",
            "Student Name, Roll No, Class, Section columns",
            "Total Attempts, Best Score, Best % columns",
            "Correct, Wrong, Unanswered counts",
            "Latest Attempt timestamp",
            "Status badges (Submitted)",
            "View Attempts button"
        ]
    },
    44: {
        title: "Student Attempts - Modal View",
        description: "Modal window showing detailed attempts by a specific student. Lists all attempts with started at, submitted at, marks, percentage, correct/wrong/unanswered counts, and status.",
        features: [
            "Student header (Roll No, Class, Section, Total Attempts)",
            "Attempts table",
            "Started At and Submitted At timestamps",
            "Marks and Percentage display",
            "Correct, Wrong, Unanswered counts with icons",
            "Status badges (Submitted)",
            "Color-coded percentages (green for high, red for low)",
            "Close button"
        ]
    },
    45: {
        title: "Quiz Details - Questions",
        description: "Detailed view of a quiz showing basic information, quiz settings, description, features, and list of questions. Allows managing questions for the quiz.",
        features: [
            "Basic Information section (Title, Code, Class, Section, Subject, Academic Year, Status)",
            "Quiz Settings (Start/End Time, Duration, Total Marks, Max Attempts, Randomization settings)",
            "Description section",
            "Quiz Features (Show Result Immediately, Leaderboard)",
            "Questions section",
            "Bulk Import and Add Question buttons",
            "Questions table (#, Question, Type, Marks, Negative, Actions)",
            "Question types (Mcq single, Mcq multiple)",
            "Edit and Delete actions for questions"
        ]
    },
    46: {
        title: "Exam Results - List",
        description: "List of all exam results/marksheets. Shows student name, admission number, term, class, percentage, result status (Pass/Fail), publication status, and actions.",
        features: [
            "Import Marksheets button",
            "Add Result/Marksheet button",
            "Search by student name or admission no",
            "Filter by Term",
            "Results table",
            "Student, Admission No, Term, Class columns",
            "Percentage display",
            "Result badges (Pass/Fail)",
            "Published status badges (Published/Hidden)",
            "Action icons (View, Edit, Toggle Visibility, Delete)"
        ]
    },
    47: {
        title: "Import Marksheets - Modal",
        description: "Modal dialog for importing marksheets from Excel/CSV files. Provides instructions, sample sheet download, and file upload functionality for bulk marksheet import.",
        features: [
            "Instructions in Hindi and English",
            "Download Dummy Sample Sheet button",
            "File upload input",
            "Allowed formats display (.xlsx, .xls, .csv)",
            "Import Now button",
            "Close button",
            "Step-by-step import instructions"
        ]
    },
    48: {
        title: "Create Marksheet Form",
        description: "Form to create a new marksheet for a student. Includes student selection, exam term details, and subject-wise marks entry table with written and practical marks.",
        features: [
            "Student dropdown selection",
            "Exam Term selection (New/Custom Term)",
            "Term Name input",
            "Session Year input",
            "Class and Section selection",
            "Exam Date picker",
            "Marks Entry table",
            "Subject-wise marks (Written Max/Obt, Practical Max/Obt, Total Max/Obt, Grade)",
            "Multiple subjects listed",
            "Save Marksheet button"
        ]
    },
    49: {
        title: "Question Papers Approval",
        description: "Page for reviewing and approving question papers uploaded by teachers. Shows pending question papers with details like title, teacher, class, section, subject, type, exam date, status, and file.",
        features: [
            "Status filter dropdown (Pending)",
            "Question Papers table",
            "Title, Teacher, Class, Section, Subject columns",
            "Type and Exam Date columns",
            "Status column",
            "File column",
            "Actions column",
            "Empty state (No question papers found)",
            "Approval workflow"
        ]
    },
    50: {
        title: "Student Marksheet - View",
        description: "Printable marksheet view showing complete student academic performance. Displays school header, student profile, subject-wise marks for terminal exams (T1, T2, T3, T4), total marks, percentage, result, and promotion status.",
        features: [
            "School branding and header (JAGMOHAN PUBLIC SCHOOL)",
            "School address and contact information",
            "Progress Report header (2ND TERM)",
            "Student Profile section",
            "Academic Performance table",
            "Terminal exam scores (T1, T2, T3, T4)",
            "Subject-wise marks breakdown",
            "Total marks and marks obtained",
            "Percentage calculation",
            "Result status (PASS/FAIL)",
            "Promotion status",
            "Print Marksheet and Download Screenshot buttons",
            "Back to Results button"
        ]
    },
    51: {
        title: "Admit Card Release & Print - Schedule Setup",
        description: "Admit card management page with Filter Students section and Subject-wise Exam Schedule. Left panel shows Exam Term, Class, and Section dropdowns to filter students. Right panel displays exam schedule table where admin can define exam date and time for each subject (Art, English, Games, Hindi, Maths, Science, Social Science) before generating admit cards.",
        features: [
            "Filter Students section (left panel)",
            "Exam Term dropdown (2nd Term 2025-2026)",
            "Class dropdown (1st)",
            "Section dropdown (A)",
            "Load Students button (purple)",
            "Subject-wise Exam Schedule section (right panel)",
            "Subtitle: Define exam date and time for each subject (Section: A)",
            "Exam schedule table with 7 subjects listed",
            "Columns: #, Subject, Exam Date, Start Time, End Time",
            "Exam Date picker with calendar icon for each subject",
            "Start Time and End Time dropdowns (hours, minutes, AM/PM)",
            "Save Subject-wise Schedule button (purple)",
            "Partially visible: Admit Card Settings and Students sections below"
        ]
    },
    52: {
        title: "Admit Card Release & Print - Settings & Students",
        description: "Complete admit card management with settings and student list. Left panel shows Admit Card Settings with exam title, date, reporting time, exam centre, and instructions. Right panel displays Students for Admit Card table with print options for each student including Print All button.",
        features: [
            "Admit Card Settings section (left panel)",
            "Exam Title input (1st Class Admit Card)",
            "Exam Date picker (15/12/2025) with calendar icon",
            "Exam/Reporting Time input (9:00 am)",
            "Exam Centre input (jagmohan public school)",
            "Instructions textarea (pen black and blue)",
            "Mark admit cards as released (published) checkbox (unchecked)",
            "Save Settings button (green)",
            "Students for Admit Card section (right panel)",
            "Print All button with printer icon",
            "Students table with columns: #, Admission No, Roll No, Name, Class, Section, Admit Card",
            "Individual Print buttons with printer icon for each student",
            "Example students: ADM0007, ADM20250001 (Sujeet Yadav), ADM0016-ADM0021",
            "Scrollable table with multiple student records"
        ]
    },
    53: {
        title: "Exam Terms Management - List",
        description: "List of all exam terms/sessions in the system. Shows term name, session year, and creation date. Admin can add new terms, edit existing ones, or delete terms. Page includes breadcrumbs and subtitle explaining the purpose.",
        features: [
            "Breadcrumbs: Dashboard / Exam Terms",
            "Page subtitle: Manage exam terms / sessions (e.g. 1st Term, Final Exam)",
            "Add Term button (purple) with plus icon",
            "Terms List table",
            "Columns: #, Name, Session Year, Created At, Actions",
            "Term examples: 2nd Term (2025-2026, created 11 Dec 2025), Exam First Session (2025-2026, created 09 Dec 2025)",
            "Edit icon (yellow pencil) and Delete icon (red trash) for each term",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    54: {
        title: "Add Exam Term Form",
        description: "Simple form to add a new exam term to the system. Requires term name with placeholder examples, and optional session year. Includes breadcrumbs and standard form controls.",
        features: [
            "Breadcrumbs: Dashboard / Exam Terms / Add",
            "Page title: Add Exam Term",
            "Term Name field with placeholder (e.g. First Term, Half Yearly, Annual Exam)",
            "Session Year field (optional) with placeholder (e.g. 2024-2025)",
            "Save button (purple)",
            "Cancel button (grey)",
            "Simple two-field form layout",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    55: {
        title: "Timetable Management - View",
        description: "Class and teacher wise timetable view showing weekly schedule. Displays timetable grid from Monday to Saturday with time slots. Shows subject, class-section, teacher name, and room number for each scheduled period. Includes filtering options.",
        features: [
            "Breadcrumbs: Dashboard / Timetable",
            "Page subtitle: Class wise & Teacher wise timetable with filters",
            "Add Period button (purple) with plus icon",
            "Filter dropdowns: Class (All Classes), Teacher (All Teachers)",
            "Filter button (purple) and Reset button (grey)",
            "Timetable grid: Monday to Saturday columns",
            "Time slots: 08:00-09:00 to 01:00-02:00 (vertical rows)",
            "Period details show: Subject, Class-Section, Teacher name, Room number",
            "Example periods: Art (1st-A, Ram Charan, B01 on Monday 10:30-11:30), English (1st-A, Ram Charan, 101 on Wednesday 11:00-12:00), Hindi (1st-A, Ram Charan, 102 on Wednesday 12:00-13:00), Games (1st-A, Ram Charan, 102 on Friday 12:00-13:00)",
            "Empty slots for other days and times",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    56: {
        title: "Add Timetable Period Form",
        description: "Form to add a new timetable period. Requires selecting class, section (All/Not specific), subject, teacher, day of week, start time, end time, and room number. Includes breadcrumbs and form validation.",
        features: [
            "Breadcrumbs: Dashboard / Timetable / Add Period",
            "Page title: Add Timetable Period",
            "Page subtitle: Create class wise & teacher wise period",
            "New Period section",
            "Class dropdown (Select Class)",
            "Section dropdown (All / Not specific)",
            "Subject dropdown (Select Subject)",
            "Teacher dropdown (Select Teacher)",
            "Day dropdown (Select Day)",
            "Start Time input with clock icon (--:--)",
            "End Time input with clock icon (--:--)",
            "Room input field with placeholder (e.g. Room 101)",
            "Save Period button (purple)",
            "Cancel button (grey)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    57: {
        title: "Classroom Management - Resources List",
        description: "List of classroom resources including files and videos organized by class and subject. Shows resource type (File/Video), title, uploaded by user, published status, display order, and actions. Resources can be downloaded (files) or watched (videos).",
        features: [
            "Page title: Classroom Management",
            "Section title: Classroom Resources",
            "Filter dropdown: All Classes",
            "Pagination dropdown: 10 entries per page",
            "Search bar with placeholder (Search...)",
            "Add Resource button (purple)",
            "Resources table",
            "Columns: #, Class, Subject, Type, Title, Resource, Uploaded By, Published, Order, Actions",
            "Type badges: File (purple button with file icon), Video (red button with play icon)",
            "Resource buttons: Download (purple, for files), Watch (red, for videos)",
            "Published status: Yes (green badge)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Examples: Excel File (File, Hindi), Hindi classes (Video, Hindi), YouTube Video Description (Video, Hindi)",
            "Table summary: Showing 1 to 3 of 3 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    58: {
        title: "Add Classroom Resource Form",
        description: "Form to add a new classroom resource (file or video). Requires selecting class, optional subject for categorization, resource type, title, description, display order, and published status. Resources are organized by class and subject.",
        features: [
            "Page title: Add Classroom Resource",
            "Class dropdown (required) - Select Class",
            "Subject dropdown (optional) - Select Subject (Optional) with hint: Select subject to categorize this resource",
            "Resource Type dropdown (required) - Select Type",
            "Title field (required)",
            "Description textarea",
            "Display Order field (optional) with hint: Lower numbers appear first",
            "Published checkbox (checked by default)",
            "Save button (purple)",
            "Cancel button (grey)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    59: {
        title: "Home Page Important Links Management",
        description: "Management page for important links displayed on the school website homepage. Shows link date, title, published status, display order, and allows adding, editing, and deleting links. Links can be sorted and searched.",
        features: [
            "Page title: Home Page Important Links",
            "Section title: Important Links",
            "Pagination dropdown: 10 entries per page",
            "Add Link button (purple)",
            "Search bar with placeholder (Search...)",
            "Important Links table",
            "Columns: #, Date, Link Title, Published, Order, Actions (all sortable with arrows)",
            "Published status: Yes (green button)",
            "Example links: This is for testing (Date: 30 Nov 2025, Order: 1), Syllbus for 11th (Date: empty, Order: empty)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Pagination summary: Showing 1 to 2 of 2 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    60: {
        title: "Home Page Notifications Management",
        description: "Management page for notifications displayed on the school website homepage. Shows notification text, new status indicator, active status, display order, and allows adding, editing, and deleting notifications.",
        features: [
            "Page title: Home Page Notifications",
            "Section title: Notifications List",
            "Pagination dropdown: 10 entries per page",
            "Add Notification button (purple)",
            "Search bar with placeholder (Search...)",
            "Notifications table",
            "Columns: #, Text, New?, Active?, Order, Actions",
            "Active status: Active (green badge)",
            "Example notification: Admission Open (Active, Order: empty)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Pagination summary: Showing 1 to 1 of 1 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    61: {
        title: "Board Toppers Management (10th & 12th)",
        description: "List of board toppers for 10th and 12th grades displayed on the website. Shows class, student name, academic stream (PCM, etc.), score percentage, display order, and allows adding, editing, and deleting topper entries.",
        features: [
            "Page title: Board Toppers (10th & 12th)",
            "Section title: Toppers List",
            "Pagination dropdown: 10 entries per page",
            "Add Topper button (purple)",
            "Search bar with placeholder (Search...)",
            "Toppers table",
            "Columns: #, Class, Name, Stream, Score, Order, Actions",
            "Example: 10th class, Student 10th-S15-25, Stream PCM, Score 96%, Order: 1",
            "Percentage display format",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Pagination summary: Showing 1 to 1 of 1 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    62: {
        title: "Posts Management - List",
        description: "List of posts/articles for the school website. Shows post date, title, type (Social, etc.), author name, published status, display order, video link, syllabus link, and actions. Allows managing website blog/content.",
        features: [
            "Page title: Posts",
            "Section title: Post List",
            "Pagination dropdown: 10 entries per page",
            "Add Post button (purple)",
            "Search bar with placeholder (Search...)",
            "Posts table",
            "Columns: #, Date, Title, Type, Author, Published, Order, Video, Syllabus, Actions (all sortable with arrows)",
            "Type badge: Social (blue pill-shaped label)",
            "Published status: Yes (green pill-shaped label)",
            "Example post: A Programmer's Life: More Than Just Code (Date: 29 Dec 2025, Author: Ram Charan, Order: 1)",
            "Video and Syllabus columns empty",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Pagination summary: Showing 1 to 1 of 1 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    63: {
        title: "Library Books Management - List",
        description: "List of library books in the school library catalog. Shows book cover thumbnail, title, author name, published status, display order, and actions. Allows managing the library book collection.",
        features: [
            "Page title: Library Books",
            "Section title: Library Books",
            "Pagination dropdown: 10 entries per page",
            "Add Book button (purple)",
            "Search bar with placeholder (Search...)",
            "Library Books table",
            "Columns: #, Cover, Title, Author, Published, Order, Actions (all sortable with arrows)",
            "Book cover thumbnails displayed (blue and white abstract design)",
            "Published status: Yes (green pill-shaped button)",
            "Example: Hindi book by Ram Kumar (Order: 1)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Pagination summary: Showing 1 to 1 of 1 entries",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    64: {
        title: "Roles Management - List",
        description: "List of all user roles in the system for access control. Shows role name, slug (machine-readable identifier), number of users assigned to each role, description, and actions. Allows managing roles and their assigned permissions.",
        features: [
            "Page title: Roles",
            "Search by name or slug input field",
            "Search icon button (blue magnifying glass) and Reset button",
            "Add Role button (purple) with plus icon",
            "Roles table",
            "Columns: #, Name, Slug, Users, Description, Actions",
            "Slug displayed as red tags",
            "User count with user icon",
            "Role examples: Administrator (slug: admin, 1 user, Full access to admin panel), Teacher (slug: teacher, 1 user, Academic staff), Student (slug: student, 4 users, Student portal user), Parent (slug: parent, 0 users, Parent/guardian portal user), Accountant (slug: accountant, 0 users, Manages fees and finance), Principal (slug: principal, 0 users, School head/management), Receptionist (slug: receptionist, 0 users, Front office staff)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    65: {
        title: "Add Role Form",
        description: "Form to create a new user role. Requires name and slug, with optional description. Includes comprehensive permission assignment section with checkboxes for all available permissions organized in three columns. Permissions are shown with labels and slugs.",
        features: [
            "Back to List button",
            "Name field (required) - pre-filled example: Sujeet yadav",
            "Slug field (required) - pre-filled example: tent_house",
            "Description textarea - pre-filled example text visible (Hostel Fee includes charges for student accommodation, lodg...)",
            "Assign Permissions section",
            "Permission checkboxes organized in three columns",
            "Permission labels with slugs in parentheses (e.g. Collect Fees (fees.collect), Create Students (students.create), Create Teachers (teachers.create))",
            "Multiple permission categories visible",
            "Create Role button (purple)",
            "Permission assignment for role-based access control",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    66: {
        title: "Permissions Management - List",
        description: "List of all permissions in the access control system. Shows permission name, slug (machine-readable identifier), description, and actions. Allows managing permissions that can be assigned to roles. Permissions control access to various system features.",
        features: [
            "Page title: Permissions",
            "Search by name or slug input field",
            "Search icon button (blue magnifying glass) and Reset button",
            "Add Permission button (purple) with plus icon",
            "Permissions table",
            "Columns: #, Name, Slug, Description, Actions",
            "Slug displayed as red pill-shaped tags",
            "Permission examples: Collect Fees (fees.collect), Create Students (students.create), Create Teachers (teachers.create), Delete Students (students.delete), Delete Teachers (teachers.delete), Edit Students (students.edit), Edit Teachers (teachers.edit), Manage Classes (classes.manage), Manage Fee Assignment (fees.assignment.manage), Manage Fee Categories (fees.categories.manage), Manage Fee Heads (fees.heads.manage), Manage Fees (manage-fees), Manage Permissions (permissions.manage), Manage Roles (roles.manage)",
            "Edit icon (yellow pencil) and Delete icon (red trash)",
            "Scrollable table with many permissions",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    67: {
        title: "Add Permission Form",
        description: "Form to create a new permission for the access control system. Admin enters a human-readable name, machine-readable slug identifier, and optional description. Permissions define what actions users with assigned roles can perform in the system.",
        features: [
            "Back to List button",
            "Page title: Add Permission",
            "Name field (required) - human-readable permission name",
            "Slug field (required) - machine-readable identifier (e.g. view-users, edit-products)",
            "Description textarea (optional) - detailed explanation of permission",
            "Create Permission button (purple)",
            "Simple three-field form layout",
            "Permission creation for role-based access control",
            "Footer: 2021 © Sspidercode, Crafted with ❤️ by SKY"
        ]
    },
    68: {
        title: "System Summary & Overview",
        description: "Complete overview and summary of the School Management System showing all major modules, features, and capabilities. Comprehensive summary of admin, student, parent, and teacher portals with their key functionalities, access control, and system integration points.",
        features: [
            "Complete system overview",
            "All modules summary (User Management, Payroll, Attendance, Classes, Assessments, Results, Fees, Website, Communication, Timetable, Classroom)",
            "Portal features overview (Admin, Student, Parent, Teacher)",
            "System capabilities and features",
            "Access control and role-based permissions",
            "Integration points between modules",
            "User role descriptions and permissions",
            "System architecture overview"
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
