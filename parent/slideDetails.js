// Slide Details - Parent Portal - All in English Only
const slideDetails = {
    1: {
        title: "Parent Login Page",
        description: "Login page for parents of Jagmohan Public School (JPS). Features email and password authentication with a modern design. Left side shows an illustration with a person working on a laptop displaying the school name, and right side contains the login form with email, password, and Remember Me checkbox.",
        features: [
            "Email and Password authentication",
            "Remember Me checkbox option",
            "Modern UI with gradient background",
            "School branding with JPS logo",
            "Illustration showing parent working on laptop",
            "Pre-filled email example: parent36@example.test"
        ]
    },
    2: {
        title: "Parent Dashboard",
        description: "Main parent dashboard showing comprehensive overview of children's academic activities. Displays children information cards with photos, student details, summary cards (Due Fees, Upcoming Exams, Result Published, Total Expenses), notice board, and all expenses section.",
        features: [
            "Breadcrumbs: Home / Parents",
            "My Children section with student cards",
            "Children_01 Card: Student 10th-S15-26, Gender: Male, Roll: #26, Admission ID: #ADM0466, Admission Date: 19/12/2025, Class: 10th (A), Image: Blue mountains, Action icons: View, Download, Upload",
            "Children_02 Card: Student 11th-S16-25, Gender: Female, Roll: #25, Admission ID: #ADM0498, Admission Date: 19/12/2025, Class: 11th (A), Image: Mont Saint-Michel, Action icons: View, Download, Upload",
            "Dashboard Summary Cards: Due Fees (₹0, red), Upcoming Exams (0, green), Result Published (0, blue), Total Expenses (₹0, teal)",
            "Notice Board section: Admission Open (29 Dec, 2025, 5 days ago)",
            "All Expenses section: Search by ID input, Date picker (dd/mm/yyyy), SEARCH button, Table: ID No, Expense Type, Amount, Status, E-mail, Date, No expenses found message",
            "Social Media Follower Cards: Facebook (1,000), Google + (800), Twitter (1,000), LinkedIn (9,000)"
        ]
    },
    3: {
        title: "My Children - List",
        description: "List of all children enrolled in the school for the parent. Shows detailed information about each child including profile picture, name, roll number, admission ID, class, section, and gender. Allows viewing information about all children.",
        features: [
            "Page subtitle: View information about all your children enrolled in the school",
            "Children cards displayed side-by-side",
            "Card 1: Student 10th-S15-26 - Profile picture (blue/white abstract landscape), Roll No: #26, Admission ID: #ADM0466, Class: 10th (A), Gender: Male",
            "Card 2: Student 11th-S16-25 - Profile picture (building image), Roll No: #25, Admission ID: #ADM0498, Class: 11th (A), Gender: Female",
            "Circular profile pictures",
            "Card-based layout with white background",
            "Clean and organized display"
        ]
    },
    4: {
        title: "Attendance - View",
        description: "Attendance records view for parent's children. Shows child selection dropdown, month selection, student information bar, attendance summary cards (Present, Absent, Half Day, Late), and detailed attendance table. Displays monthly attendance status.",
        features: [
            "Page subtitle: View attendance records for your children",
            "Select Child dropdown: Student 10th-S15-26 (10th - A)",
            "Select Month dropdown: January 2026",
            "Student Information Bar: Student 10th-S15-26 - 10th (A) (blue bar)",
            "Attendance Summary Cards: 0 Present (green), 0 Absent (red), 0 Half Day (yellow), 0 Late (light blue)",
            "No attendance records found message (yellow bar) for selected month",
            "Empty state when no records available",
            "Color-coded summary cards"
        ]
    },
    5: {
        title: "Results / Report Card - View",
        description: "Results and report cards view for parent's children. Shows child selection dropdown and published results. Displays exam results, marksheets, and report cards for selected child. Shows message when no results are published.",
        features: [
            "Page subtitle: View exam results and report cards for your children",
            "Select Child dropdown: Student 10th-S15-26 (10th - A)",
            "Selected child display: Student 10th-S15-26 - 10th (A) (blue bar)",
            "No published results found message (yellow box) for selected child",
            "Empty state when no results are published",
            "Child-specific results display",
            "Results table structure (when results available): Term, Exam Date, Percentage, Result, Grade, Marksheet"
        ]
    },
    6: {
        title: "Upcoming Exams - View",
        description: "Upcoming exams schedule view for parent's children. Shows child selection dropdown and upcoming exam schedules. Displays exam dates, subjects, and exam details for the selected child's class. Shows message when no exams are scheduled.",
        features: [
            "Page subtitle: View upcoming exam schedules for your children",
            "Select Child dropdown: Student 10th-S15-26 (10th - A)",
            "Selected child display: Student 10th-S15-26 - 10th (A) (blue bar)",
            "No upcoming exams found message (yellow box) for selected child's class",
            "Empty state when no exams are scheduled",
            "Child and class-specific exam display",
            "Exam schedule table structure (when exams available): Exam Name, Subject, Date, Time, Type"
        ]
    },
    7: {
        title: "Fee Details & Payments - View",
        description: "Fee details and payment history view for parent's children. Shows child selection dropdown, fee summary cards (Total Paid, Total Pending, Total Collections), and fee collection records. Displays payment history and receipts.",
        features: [
            "Page subtitle: View fee details, payment history, and receipts for your children",
            "Select Child dropdown: Student 10th-S15-26 (10th - A)",
            "Selected child display: Student 10th-S15-26 - 10th (A) (blue bar)",
            "Fee Summary Cards: Total Paid (₹ 0.00, green), Total Pending (₹ 0.00, red), Total Collections (0, cyan)",
            "No fee collections found message (yellow box) for selected child",
            "Empty state when no fee records available",
            "Fee collection table structure (when records available): Receipt No, Month, Amount, Paid, Pending, Status, Date, Receipt"
        ]
    },
    8: {
        title: "All Expenses - View",
        description: "All expenses view showing expense records and payment history for parent's children. Displays total expenses, child selection, search functionality, and expense records table. Allows searching by receipt number, name, or admission number.",
        features: [
            "Page subtitle: View all expense records and payment history for your children",
            "Total Expenses display: Total Expenses: ₹0.00",
            "Select Child dropdown: All Children",
            "Search input: Search by Receipt No / Name / Admission No",
            "Search button (purple) with magnifying glass icon",
            "Reset button (dark gray) with refresh icon",
            "No expense records found message (light blue banner)",
            "Empty state when no expenses recorded",
            "Expense table structure (when records available): ID No, Expense Type, Amount, Status, E-mail, Date"
        ]
    },
    9: {
        title: "Notices - List",
        description: "School notices and announcements view for parents. Shows list of all school notices with notice text and dates. Displays important notices like exam dates, holidays, events, and general announcements.",
        features: [
            "Page subtitle: View all school notices and announcements",
            "Notices list display",
            "Notice cards with white background",
            "Example notice: Admission Open (Date: 29/12/2025)",
            "Notice text and date display",
            "Card-based layout",
            "Empty state for no notices",
            "Chronological notice listing"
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
