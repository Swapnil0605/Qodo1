export type ServiceSlug = "preschool" | "school" | "college";

export interface ServicePillar {
  title: string;
  description: string;
}

export interface ServiceGridItem {
  title: string;
  description: string;
}

export interface ServiceChallengeItem {
  title: string;
  description: string;
  image: string;
}

export interface ServiceCoreFeatureItem {
  title: string;
  subLabel: string;
  description: string;
  tags: string[];
}

export interface ServicePageContent {
  slug: ServiceSlug;
  navLabel: string;
  shortTitle: string;
  heroBadge: string;
  metaTitle: string;
  metaDescription: string;
  heroTitleLine1: string;
  heroTitleHighlight: string;
  heroDescription: string;
  heroProductImage: string;
  heroProductAlt: string;
  heroImage: string;
  heroImageAlt: string;
  heroShowcaseImage: string;
  heroShowcaseAlt: string;
  pillars: ServicePillar[];
  overviewParagraphs: string[];
  quickSpecs: { label: string; value: string }[];
  featuresHeading: string;
  featuresIntro: string;
  features: ServiceCoreFeatureItem[];
  challengeHeadingTop: string;
  challengeHeadingAccent: string;
  problemIntro: string;
  problems: ServiceChallengeItem[];
  solutionHeadingLines: string[];
  solutionIntro: string;
  solutions: ServiceGridItem[];
  ctaHeadline: string;
  ctaDescription: string;
  queryPlan: string;
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageContent> = {
  preschool: {
    slug: "preschool",
    navLabel: "Preschool & Daycare",
    shortTitle: "Preschool & Daycare",
    heroBadge: "Preschool & Daycare Service",
    metaTitle: "Preschool & Daycare Management | Qodo",
    metaDescription:
      "Smart cloud preschool and daycare management software by Qodo for admissions, attendance, fees, daily routines and parent engagement.",
    heroTitleLine1: "Smart Preschool Management.",
    heroTitleHighlight: "Simple & Connected.",
    heroDescription:
      "Run Playgroup, Nursery, LKG, UKG and Daycare operations from one cloud platform, available ready made or customised to your center.",
    heroProductImage: "/media/images/hero2%20(3).png",
    heroProductAlt: "Qodo Preschool Management Software Portal",
    heroImage: "/media/images/preschool-student.jpg",
    heroImageAlt: "Preschool child learning in classroom",
    heroShowcaseImage: "/media/images/preschool_classes.png",
    heroShowcaseAlt: "Qodo preschool batch and classroom view",
    pillars: [
      {
        title: "Simplify Center Operations",
        description:
          "Digitize admissions, attendance, fee collection, communication and daily batch administration from one platform.",
      },
      {
        title: "Enhance Parent Engagement",
        description:
          "Keep parents connected with real time updates, daily child observations, notifications and activity feeds.",
      },
      {
        title: "Save Time Every Day",
        description:
          "Automate routine paperwork and billing tasks so educators can focus on early childhood care and learning.",
      },
    ],
    overviewParagraphs: [
      "Qodo is a modern cloud based Preschool Management Software built to simplify every aspect of early learning administration. It connects center directors, teachers, parents and support staff through one clear platform for Playgroup, Nursery, LKG, UKG and Daycare batches.",
      "Designed around preschool and daycare centers, Qodo removes paper registers, improves daily teacher and parent collaboration, supports pickup awareness and gives directors instant visibility into center operations.",
    ],
    quickSpecs: [
      { label: "Age Groups", value: "Playgroup to UKG & Daycare" },
      { label: "Deployment", value: "Ready Made + Customised" },
      { label: "Headquarters", value: "Pune, India" },
    ],
    featuresHeading: "Manage a Modern Preschool",
    featuresIntro:
      "Qodo brings early childhood admissions, daily routines, parent communication and fee billing together in one easy to use cloud platform.",
    features: [
      {
        title: "Admissions & Child Records",
        subLabel: "ENROLLMENT & DIRECTORY",
        description:
          "Manage enquiries, paperless enrollment, Playgroup to UKG batch allocation and searchable child profiles from one dashboard.",
        tags: [
          "Digital Enquiries",
          "Paperless Admissions",
          "Playgroup to UKG Batches",
          "Searchable Child Profiles",
        ],
      },
      {
        title: "Daily Attendance & Check Ins",
        subLabel: "CLASSROOM LOGS & PRESENCE",
        description:
          "Mark student and staff attendance quickly with daily arrival logs and instant attendance alerts for parents.",
        tags: [
          "Instant Attendance",
          "Arrival & Pickup Logs",
          "Staff Tracking",
          "Parent Alerts",
        ],
      },
      {
        title: "Fee Schedules & Receipts",
        subLabel: "BILLING & REMINDERS",
        description:
          "Automate monthly or term fee cycles, payment reminders, expected versus collected tracking and digital receipts.",
        tags: [
          "Monthly & Term Cycles",
          "Due Reminders",
          "Digital Fee Receipts",
          "Collection Summary",
        ],
      },
      {
        title: "Parent & Teacher Diary App",
        subLabel: "DAILY CARE & COMMUNICATION",
        description:
          "Share meal, nap, behaviour, health notes and classroom announcements seamlessly on dedicated mobile portals.",
        tags: [
          "Meal & Nap Notes",
          "Health Observations",
          "Behaviour Updates",
          "Mobile Parent Feed",
        ],
      },
    ],
    challengeHeadingTop: "Challenges Faced in",
    challengeHeadingAccent: "Preschool Operations",
    problemIntro:
      "Running a preschool or daycare demands constant coordination between classrooms and families. Manual paper registers, scattered chat groups and paper pickup slips slow staff down and leave parents waiting for updates.",
    problems: [
      {
        title: "Manual Paper Administration",
        description:
          "Paper enquiry books, attendance registers and manual receipt pads consume hours of coordinator time every week.",
        image: "/media/images/Manual%20Paper%20Administration.png",
      },
      {
        title: "Disconnected Parent Updates",
        description:
          "Scattered chat groups cause parents to miss important notices, activity notes and fee due reminders.",
        image: "/media/images/Disconnected%20Parent%20Updates.png",
      },
      {
        title: "Limited Center Visibility",
        description:
          "Without live dashboards, directors struggle to track admissions conversion, daily attendance and fee dues.",
        image: "/media/images/Limited%20Center%20Visibility.png",
      },
      {
        title: "Child Handoff & Care Gaps",
        description:
          "Relying on paper slips for health notes, allergies and pickup authorization increases daily coordination errors.",
        image: "/media/images/Child%20Handoff%20%26%20Care%20Gaps.png",
      },
    ],
    solutionHeadingLines: [
      "Everything your preschool needs.",
      "One smart platform.",
    ],
    solutionIntro:
      "Qodo centralizes every preschool and daycare workflow into a secure cloud workspace, available ready to launch out of the box or tailored around your center schedule.",
    solutions: [
      {
        title: "Complete Preschool System",
        description:
          "Run admissions, daycare batches, attendance, fee slabs, daily notes and announcements from a single login.",
      },
      {
        title: "Real Time Parent Engagement",
        description:
          "Deliver instant attendance updates, child observations, health check alerts and fee receipts right to families.",
      },
      {
        title: "Automated Daily Tasks",
        description:
          "Cut repetitive ledger entries so teachers spend less time on forms and more time with children.",
      },
      {
        title: "Ready Made or Customised",
        description:
          "Start fast with pre built Playgroup to UKG templates or customise fee rules and observation tags for your brand.",
      },
    ],
    ctaHeadline: "Ready to Simplify Your Preschool?",
    ctaDescription:
      "Speak with our team to launch Qodo for your preschool or daycare center.",
    queryPlan: "Preschool & Daycare Management Service",
  },

  school: {
    slug: "school",
    navLabel: "School Management",
    shortTitle: "School Management",
    heroBadge: "School Management Service",
    metaTitle: "School Management Service | Qodo",
    metaDescription:
      "K12 school management platform by Qodo unifying grade allocation, attendance, homework, PTM scheduling, fee collection and digital certificates.",
    heroTitleLine1: "Unified School Management.",
    heroTitleHighlight: "Structured & Reliable.",
    heroDescription:
      "Unify admissions, grade sections, live attendance, homework, fees and digital certificates across primary and secondary wings.",
    heroProductImage: "/media/images/hero_image.png",
    heroProductAlt: "Qodo K12 School Management Software Portal",
    heroImage: "/media/images/school-student.webp",
    heroImageAlt: "K12 school student studying in classroom",
    heroShowcaseImage: "/media/images/school_classes.png",
    heroShowcaseAlt: "Qodo K12 grade and section management view",
    pillars: [
      {
        title: "Unify Academic Grades",
        description:
          "Organize Primary, Middle and Senior Secondary sections with clear teacher assignments, timetables and class rosters.",
      },
      {
        title: "Keep Staff & Parents Aligned",
        description:
          "Share homework, attendance alerts, circulars and PTM slots reliably without messy chat threads.",
      },
      {
        title: "Streamline Fees & Certificates",
        description:
          "Automate term fee slabs, due reminders and 1 click bonafide, offer and leaving certificate issuance.",
      },
    ],
    overviewParagraphs: [
      "Qodo helps K12 schools replace disconnected spreadsheets, register books and manual notices with a single structured cloud system. Principals, coordinators, class teachers and administrative offices work from shared, accurate records across every grade.",
      "From Grade 1 to Grade 12, schools can adopt Qodo's ready made workflows right away or configure custom fee structures, PTM schedules, certificate templates and role permissions.",
    ],
    quickSpecs: [
      { label: "Grades Served", value: "Primary to Senior K12" },
      { label: "Deployment", value: "Ready Made + Customised" },
      { label: "Headquarters", value: "Pune, India" },
    ],
    featuresHeading: "Everything for Modern K12 Schools",
    featuresIntro:
      "Qodo connects school admissions, section scheduling, live attendance, parent communication, fee accounting and official certificates.",
    features: [
      {
        title: "Grade & Section Allocation",
        subLabel: "ACADEMIC STRUCTURE",
        description:
          "Structure classes, divisions, subjects and class teacher mappings cleanly across primary and secondary wings.",
        tags: [
          "Primary to Senior K12",
          "Division Mapping",
          "Class Teacher Setup",
          "Subject Rosters",
        ],
      },
      {
        title: "Attendance & Homework Sync",
        subLabel: "DAILY ACADEMIC WORKFLOWS",
        description:
          "Mark daily student and faculty attendance in seconds while publishing subject homework straight to parent apps.",
        tags: [
          "Student & Staff Attendance",
          "Daily Homework",
          "Class Timetables",
          "Instant Parent Sync",
        ],
      },
      {
        title: "PTM Scheduling & Circulars",
        subLabel: "CAMPUS COMMUNICATION",
        description:
          "Coordinate Parent Teacher Meeting slots, exam circulars and important campus announcements from one hub.",
        tags: [
          "PTM Slot Booking",
          "Exam Circulars",
          "Targeted Notices",
          "Parent App Alerts",
        ],
      },
      {
        title: "Fees & Digital Certificates",
        subLabel: "FINANCE & OFFICIAL DOCUMENTS",
        description:
          "Track term fee dues with instant receipts and generate official bonafide or leaving certificates without office queues.",
        tags: [
          "Term Fee Slabs",
          "Automated Dues",
          "Bonafide Certificates",
          "Leaving Certificates",
        ],
      },
    ],
    challengeHeadingTop: "Challenges Across",
    challengeHeadingAccent: "K12 School Campuses",
    problemIntro:
      "As K12 enrollment grows across grades and sections, disconnected spreadsheets, printed homework diaries and manual fee reconciliation create heavy office workloads during admissions and term cycles.",
    problems: [
      {
        title: "Scattered Section Spreadsheets",
        description:
          "Keeping student lists, teacher timetables and class transfers updated across separate files invites errors.",
        image: "/media/images/Scattered%20Section%20Spreadsheets.png",
      },
      {
        title: "Slow Homework & PTM Coordination",
        description:
          "Printed diaries and informal messaging make it hard for schools to track what families actually received.",
        image: "/media/images/Slow%20Homework%20%26%20PTM%20Coordination.png",
      },
      {
        title: "Manual Fee & Due Reconciliation",
        description:
          "Chasing overdue term fees, issuing duplicate receipts and summarizing collections delays monthly audits.",
        image: "/media/images/Manual%20Fee%20%26%20Due%20Reconciliation.png",
      },
      {
        title: "Paper Certificate Bottlenecks",
        description:
          "Preparing bonafide letters and transfer certificates manually forces families to wait days for signatures.",
        image: "/media/images/Paper%20Certificate%20Bottlenecks.png",
      },
    ],
    solutionHeadingLines: [
      "Every grade aligned.",
      "One structured school platform.",
    ],
    solutionIntro:
      "Qodo equips your K12 leadership, faculty and office teams with synchronized workflows built for accuracy at scale.",
    solutions: [
      {
        title: "Connected K12 Directory",
        description:
          "Enter student admission details once and keep attendance, fee accounts and certificates synced across grades.",
      },
      {
        title: "Clear Teacher Workflows",
        description:
          "Give teachers mobile tools for daily attendance, homework posting and classroom notes with role scoped access.",
      },
      {
        title: "Transparent Fee Control",
        description:
          "Automate installment slabs, timely payment reminders and instant audit ready fee collection summaries.",
      },
      {
        title: "Ready Made or Customised",
        description:
          "Deploy standard K12 workflows immediately or configure custom certificate layouts and multi wing permissions.",
      },
    ],
    ctaHeadline: "Ready to Upgrade Your School Operations?",
    ctaDescription:
      "Talk to our team to configure Qodo for your K12 school workflows.",
    queryPlan: "School Management Service",
  },

  college: {
    slug: "college",
    navLabel: "College Management",
    shortTitle: "College Management",
    heroBadge: "College Management Service",
    metaTitle: "College Management Service | Qodo",
    metaDescription:
      "Higher education management software by Qodo for departments, degree programmes, faculty schedules, course wise fees and centralized student records.",
    heroTitleLine1: "Campus Management for",
    heroTitleHighlight: "Colleges & Institutes.",
    heroDescription:
      "Centralize academic departments, degree batches, faculty portals, course wise fee slabs and student records in one cloud system.",
    heroProductImage: "/media/images/hero4%20(3).png",
    heroProductAlt: "Qodo College Management Software Portal",
    heroImage: "/media/images/college-student.png",
    heroImageAlt: "College students collaborating on campus",
    heroShowcaseImage: "/media/images/college_classes.png",
    heroShowcaseAlt: "Qodo college courses and department directory view",
    pillars: [
      {
        title: "Organize Degree Departments",
        description:
          "Structure undergraduate and postgraduate programmes across B.Tech, B.Sc, B.A., B.Com and MBA batches cleanly.",
      },
      {
        title: "Empower Faculty & Admins",
        description:
          "Assign department heads, faculty members and office staff granular access tailored to each role.",
      },
      {
        title: "Track Course Wise Fees",
        description:
          "Monitor semester fee slabs, installment collections and pending dues across every stream in real time.",
      },
    ],
    overviewParagraphs: [
      "Colleges and professional institutes manage diverse academic streams, semester calendars and thousands of active student records across departments. Qodo unifies department management, faculty coordination, attendance, course wise fees and official documents in one cloud portal.",
      "Whether your institute prefers our structured ready made setup or needs custom department workflows and multi branch governance, Qodo adapts cleanly to your academic regulations.",
    ],
    quickSpecs: [
      { label: "Programmes", value: "UG, PG & Professional" },
      { label: "Deployment", value: "Ready Made + Customised" },
      { label: "Headquarters", value: "Pune, India" },
    ],
    featuresHeading: "Built for Higher Education Campuses",
    featuresIntro:
      "Qodo supports multi department academic administration, searchable student lifecycles, granular role access and course wise fee analytics.",
    features: [
      {
        title: "Department & Degree Setup",
        subLabel: "HIGHER EDUCATION STRUCTURE",
        description:
          "Configure streams, semester cohorts, subject allocations and multi campus academic structures in minutes.",
        tags: [
          "UG & PG Streams",
          "Semester Cohorts",
          "B.Tech & MBA Batches",
          "Multi Branch Control",
        ],
      },
      {
        title: "Faculty & Role Access Control",
        subLabel: "GOVERNANCE & PORTALS",
        description:
          "Grant scoped portal logins for principals, HODs, lecturers, finance officers and students.",
        tags: [
          "Principal & HOD Views",
          "Faculty Logins",
          "Department Permissions",
          "Timetable Coordination",
        ],
      },
      {
        title: "Course Wise Fee Analytics",
        subLabel: "PROGRAMME FINANCE",
        description:
          "Manage distinct programme fee structures, due tracking, digital receipts and department revenue reports.",
        tags: [
          "Stream Fee Slabs",
          "Expected vs Collected",
          "Pending Due Tracking",
          "Digital Receipts",
        ],
      },
      {
        title: "Centralized Student Lifecycle",
        subLabel: "INSTITUTIONAL RECORDS",
        description:
          "Keep enquiry records, semester attendance, academic notices and bonafide or leaving certificates in one place.",
        tags: [
          "Admission History",
          "Semester Attendance",
          "Academic Notices",
          "Digital Certificates",
        ],
      },
    ],
    challengeHeadingTop: "Challenges in",
    challengeHeadingAccent: "College Administration",
    problemIntro:
      "When admissions offices, academic departments and finance teams rely on separate tools, consolidating stream wise attendance, varying semester fee slabs and leadership reports takes days.",
    problems: [
      {
        title: "Disconnected Stream Records",
        description:
          "Each department maintaining its own attendance sheets and student lists creates duplicate and conflicting records.",
        image: "/media/images/Disconnected%20Stream%20Records.png",
      },
      {
        title: "Complex Course Fee Slabs",
        description:
          "Varying semester fees across B.Tech, B.Sc, B.Com and MBA batches are error prone to track manually.",
        image: "/media/images/Complex%20Course%20Fee%20Slabs.png",
      },
      {
        title: "Access & Governance Risks",
        description:
          "Sharing master spreadsheets across offices makes it difficult to enforce department level permissions.",
        image: "/media/images/Access%20%26%20Governance%20Risks.png",
      },
      {
        title: "Delayed Leadership Metrics",
        description:
          "Management teams lack live visibility into admissions funnels, semester attendance and pending fees.",
        image: "/media/images/Delayed%20Leadership%20Metrics.png",
      },
    ],
    solutionHeadingLines: [
      "Every department connected.",
      "One centralized ERP.",
    ],
    solutionIntro:
      "Qodo brings campus leadership, faculty and accounts onto a unified cloud system engineered for clarity across programmes.",
    solutions: [
      {
        title: "Unified Campus Architecture",
        description:
          "Manage multiple streams, batches and institutional branches through one centralized cloud directory.",
      },
      {
        title: "Granular Role Permissions",
        description:
          "Ensure principals, HODs, faculty and accounts staff access only the records relevant to their responsibilities.",
      },
      {
        title: "Real Time Finance Visibility",
        description:
          "Compare expected versus collected revenue per course and automate fee due reminders effortlessly.",
      },
      {
        title: "Ready Made or Customised",
        description:
          "Start quickly with structured degree templates or tailor semester workflows and certificate approvals to your institute.",
      },
    ],
    ctaHeadline: "Ready to Modernize Your College Campus?",
    ctaDescription:
      "Connect with our team to tailor Qodo for your departments and degree programmes.",
    queryPlan: "College Management Service",
  },
};
