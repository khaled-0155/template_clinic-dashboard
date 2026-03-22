import dayjs from "dayjs";
const today = dayjs();

export const appointmentsMock = [
  {
    id: 1,
    doctor: {
      name: "Dr. John Smith",
      specialty: "Urology",
      avatar: "/images/users/doctor-01.webp",
    },
    patient: {
      name: "Dominic Foster",
      phone: "+1 41254 45214",
      avatar: "/images/users/user-01.jpg",
    },
    datetime: today.hour(11).minute(30).toISOString(),
    mode: "Online",
    status: "confirmed",
  },
  {
    id: 2,
    doctor: {
      name: "Dr. Lisa White",
      specialty: "Cardiology",
      avatar: "/images/users/doctor-02.webp",
    },
    patient: {
      name: "Charlotte Bennett",
      phone: "+1 65895 41247",
      avatar: "/images/users/user-02.jpg",
    },
    datetime: today.add(1, "day").hour(10).toISOString(),
    mode: "In-Person",
    status: "cancelled",
  },
  {
    id: 3,
    doctor: {
      name: "Dr. Patricia Brown",
      specialty: "Dermatology",
      avatar: "/images/users/doctor-03.webp",
    },
    patient: {
      name: "Ethan Sullivan",
      phone: "+1 62458 45845",
      avatar: "/images/users/user-03.jpg",
    },
    datetime: today.add(2, "day").hour(12).toISOString(),
    mode: "Online",
    status: "confirmed",
  },
  {
    id: 4,
    doctor: {
      name: "Dr. Rachel Green",
      specialty: "ENT Surgery",
      avatar: "/images/users/doctor-04.webp",
    },
    patient: {
      name: "Brianna Thompson",
      phone: "+1 61422 45214",
      avatar: "/images/users/user-04.jpg",
    },
    datetime: today.add(3, "day").hour(9).toISOString(),
    mode: "Online",
    status: "checked",
  },
  {
    id: 5,
    doctor: {
      name: "Dr. Michael Smith",
      specialty: "Radiology",
      avatar: "/images/users/doctor-01.webp",
    },
    patient: {
      name: "Braun Tucker",
      phone: "+1 47851 26371",
      avatar: "/images/users/user-01.jpg",
    },
    datetime: today.add(4, "day").hour(14).toISOString(),
    mode: "Online",
    status: "schedule",
  },
];

export const mockNotifications = [
  {
    id: 1,
    name: "Dr. Smith",
    messageKey: "notifications.surgeryUpdated",
    time: "notifications.time_4min",
    avatar: "/images/users/doctor-01.webp",
  },
  {
    id: 2,
    name: "Dr. Patel",
    messageKey: "notifications.followUpCompleted",
    time: "notifications.time_8min",
    avatar: "/images/users/doctor-02.webp",
  },
  {
    id: 3,
    name: "Emily",
    messageKey: "notifications.appointmentBooked",
    time: "notifications.time_12min",
    avatar: "/images/users/doctor-03.webp",
  },
  {
    id: 4,
    name: "Dr. Lee",
    messageKey: "notifications.prescriptionApproved",
    time: "notifications.time_18min",
    avatar: "/images/users/doctor-04.webp",
  },
];

export const dashboardStatsMock = [
  {
    key: "patients",
    titleKey: "dashboard.stats.patients",
    value: 108,
    percent: "+20%",
    trend: "up",
    color: "#1677ff",
    chart: [
      { value: 12 },
      { value: 18 },
      { value: 25 },
      { value: 30 },
      { value: 38 },
      { value: 44 },
      { value: 50 },
    ],
  },
  {
    key: "appointments",
    titleKey: "dashboard.stats.appointments",
    value: 658,
    percent: "-15%",
    trend: "down",
    color: "#fa541c",
    chart: [
      { value: 50 },
      { value: 65 },
      { value: 70 },
      { value: 80 },
      { value: 60 },
      { value: 40 },
      { value: 75 },
    ],
  },
  {
    key: "doctors",
    titleKey: "dashboard.stats.doctors",
    value: 565,
    percent: "+18%",
    trend: "up",
    color: "#722ed1",
    chart: [
      { value: 20 },
      { value: 30 },
      { value: 35 },
      { value: 32 },
      { value: 45 },
      { value: 40 },
      { value: 50 },
    ],
  },
  {
    key: "transactions",
    titleKey: "dashboard.stats.transactions",
    value: "$5,523.56",
    percent: "+12%",
    trend: "up",
    color: "#eb2f96",
    chart: [
      { value: 40 },
      { value: 35 },
      { value: 50 },
      { value: 55 },
      { value: 45 },
      { value: 60 },
      { value: 30 },
    ],
  },
];

export const appointmentStatisticsMock = {
  summary: {
    all: 6314,
    cancelled: 456,
    reschedule: 745,
    completed: 4578,
  },

  chart: [
    { month: "Jan", completed: 1200, ongoing: 400, rescheduled: 300 },
    { month: "Feb", completed: 1500, ongoing: 500, rescheduled: 600 },
    { month: "Mar", completed: 1800, ongoing: 500, rescheduled: 1000 },
    { month: "Apr", completed: 1700, ongoing: 600, rescheduled: 1100 },
    { month: "May", completed: 1900, ongoing: 700, rescheduled: 1800 },
    { month: "Jun", completed: 900, ongoing: 400, rescheduled: 500 },
    { month: "Jul", completed: 1300, ongoing: 500, rescheduled: 700 },
    { month: "Aug", completed: 1400, ongoing: 600, rescheduled: 800 },
    { month: "Sep", completed: 2000, ongoing: 800, rescheduled: 1500 },
    { month: "Oct", completed: 1900, ongoing: 700, rescheduled: 1600 },
    { month: "Nov", completed: 1600, ongoing: 500, rescheduled: 1000 },
    { month: "Dec", completed: 1400, ongoing: 600, rescheduled: 900 },
  ],
};

export const dashboardQuickModulesMock = [
  {
    key: "patients",
    labelKey: "dashboard.quick.patients",
    icon: "patients",
    path: "/patients",
    color: "#1677ff",
    bg: "#eaf3ff",
  },
  {
    key: "doctors",
    labelKey: "dashboard.quick.doctors",
    icon: "doctors",
    path: "/doctors",
    color: "#16a34a",
    bg: "#eaf7ef",
  },
  {
    key: "labs",
    labelKey: "dashboard.quick.labs",
    icon: "labs",
    path: "/labs",
    color: "#f59e0b",
    bg: "#fff6e6",
  },
  {
    key: "prescriptions",
    labelKey: "dashboard.quick.prescriptions",
    icon: "prescriptions",
    path: "/prescriptions",
    color: "#ef4444",
    bg: "#fdecec",
  },
  {
    key: "visits",
    labelKey: "dashboard.quick.visits",
    icon: "visits",
    path: "/visits",
    color: "#7c3aed",
    bg: "#f3ecff",
  },
  {
    key: "results",
    labelKey: "dashboard.quick.results",
    icon: "results",
    path: "/medical-results",
    color: "#0f766e",
    bg: "#e6f7f5",
  },
];

export const topPatientsMock = [
  {
    id: 1,
    name: "Jesus Adams",
    avatar: "/images/users/user-01.jpg",
    totalPaid: "$1,250",
    appointments: 80,
  },
  {
    id: 2,
    name: "Ezra Belcher",
    avatar: "/images/users/user-02.jpg",
    totalPaid: "$980",
    appointments: 60,
  },
  {
    id: 3,
    name: "Glen Lentz",
    avatar: "/images/users/user-03.jpg",
    totalPaid: "$820",
    appointments: 40,
  },
  {
    id: 4,
    name: "Bernard Griffith",
    avatar: "/images/users/user-04.jpg",
    totalPaid: "$600",
    appointments: 25,
  },
  {
    id: 5,
    name: "John Elsass",
    avatar: "/images/users/user-02.jpg",
    totalPaid: "$520",
    appointments: 25,
  },
];

export const transactionsMock = [
  {
    id: 1,
    titleKey: "dashboard.transactions.checkup",
    invoice: "#INV5889",
    amount: "+$234",
    type: "income",
  },
  {
    id: 2,
    titleKey: "dashboard.transactions.consultation",
    invoice: "#INV7874",
    amount: "+$234",
    type: "income",
  },
  {
    id: 3,
    titleKey: "dashboard.transactions.purchase",
    invoice: "#INV4458",
    amount: "-$69",
    type: "expense",
  },
  {
    id: 4,
    titleKey: "dashboard.transactions.consultation",
    invoice: "#INV6621",
    amount: "+$180",
    type: "income",
  },
  {
    id: 5,
    titleKey: "dashboard.transactions.checkup",
    invoice: "#INV7742",
    amount: "+$120",
    type: "income",
  },
];

export const doctorDashboardStatsMock = [
  {
    key: "completed",
    titleKey: "completedAppointments",
    value: 658,
    percent: "+35%",
    trend: "up",
    color: "#4f46e5",
    chart: [
      { value: 10 },
      { value: 20 },
      { value: 15 },
      { value: 25 },
      { value: 18 },
      { value: 30 },
      { value: 22 },
    ],
  },
  {
    key: "cancelled",
    titleKey: "cancelledAppointments",
    value: 35,
    percent: "+45%",
    trend: "up",
    color: "#ef4444",
    chart: [
      { value: 5 },
      { value: 8 },
      { value: 6 },
      { value: 10 },
      { value: 7 },
      { value: 12 },
      { value: 9 },
    ],
  },
  {
    key: "upcoming",
    titleKey: "upcomingAppointments",
    value: 125,
    percent: "-15%",
    trend: "down",
    color: "#10b981",
    chart: [
      { value: 12 },
      { value: 18 },
      { value: 14 },
      { value: 20 },
      { value: 16 },
      { value: 22 },
      { value: 19 },
    ],
  },
  {
    key: "total",
    titleKey: "totalAppointments",
    value: 818,
    percent: "+21%",
    trend: "up",
    color: "#6366f1",
    chart: [
      { value: 20 },
      { value: 30 },
      { value: 25 },
      { value: 35 },
      { value: 28 },
      { value: 40 },
      { value: 32 },
    ],
  },
];

export const doctorSchedulesMock = [
  {
    id: 1,
    weekDay: "monday",
    startTime: "2024-01-01T09:00:00",
    endTime: "2024-01-01T11:00:00",
    isActive: true,
    branch: {
      name: "NYC Medical Center",
      address: "New York, NY",
    },
  },
  {
    id: 2,
    weekDay: "monday",
    startTime: "2024-01-01T13:00:00",
    endTime: "2024-01-01T15:00:00",
    isActive: false,
    branch: {
      name: "Brooklyn Clinic",
      address: "Brooklyn, NY",
    },
  },

  // Tuesday
  {
    id: 3,
    weekDay: "tuesday",
    startTime: "2024-01-02T10:00:00",
    endTime: "2024-01-02T12:00:00",
    isActive: true,
    branch: {
      name: "LA Health Center",
      address: "Los Angeles, CA",
    },
  },

  // Wednesday
  {
    id: 4,
    weekDay: "wednesday",
    startTime: "2024-01-03T08:30:00",
    endTime: "2024-01-03T11:30:00",
    isActive: true,
    branch: {
      name: "Chicago Care Clinic",
      address: "Chicago, IL",
    },
  },
  {
    id: 5,
    weekDay: "wednesday",
    startTime: "2024-01-03T14:00:00",
    endTime: "2024-01-03T17:00:00",
    isActive: true,
    branch: {
      name: "Downtown Chicago Hospital",
      address: "Chicago, IL",
    },
  },

  // Thursday
  {
    id: 6,
    weekDay: "thursday",
    startTime: "2024-01-04T09:00:00",
    endTime: "2024-01-04T12:00:00",
    isActive: false,
    branch: {
      name: "Houston Medical Hub",
      address: "Houston, TX",
    },
  },

  // Friday
  {
    id: 7,
    weekDay: "friday",
    startTime: "2024-01-05T11:00:00",
    endTime: "2024-01-05T14:00:00",
    isActive: true,
    branch: {
      name: "Miami Beach Clinic",
      address: "Miami, FL",
    },
  },
];

export const doctorsMock = [
  {
    id: 1,
    name: "Dr. Mick Thompson",
    specialization: "Cardiology",
    email: "mick@example.com",
    phone: "+1 54554 54584",
    fee: 458,
    status: "available",
    avatar: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Dr. Sarah Johnson",
    specialization: "Orthopedics",
    email: "sarah@example.com",
    phone: "+1 43554 54584",
    fee: 512,
    status: "available",
    avatar: "https://i.pravatar.cc/100?img=2",
  },
  {
    id: 3,
    name: "Dr. Emily Carter",
    specialization: "Pediatrics",
    email: "emily@example.com",
    phone: "+1 47554 54585",
    fee: 635,
    status: "available",
    avatar: "https://i.pravatar.cc/100?img=3",
  },
  {
    id: 4,
    name: "Dr. John Smith",
    specialization: "Neurology",
    email: "john@example.com",
    phone: "+1 41452 54588",
    fee: 703,
    status: "unavailable",
    avatar: "https://i.pravatar.cc/100?img=4",
  },
  {
    id: 5,
    name: "Dr. Anna Kim",
    specialization: "Psychiatry",
    email: "anna@example.com",
    phone: "+1 51247 54587",
    fee: 550,
    status: "available",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
];

export const branchesMock = [
  {
    id: 1,
    name: "Main Clinic - New York",
    city: "New York",
    country: "USA",
    address: "123 5th Avenue, Manhattan",
    phone: "+1 212 555 1234",
    email: "ny@clinic.com",
    manager: "Ahmed Hassan",
    status: "Active",
    createdAt: "2024-01-05",
  },
  {
    id: 2,
    name: "Downtown Center - Chicago",
    city: "Chicago",
    country: "USA",
    address: "456 Michigan Ave",
    phone: "+1 312 555 5678",
    email: "chicago@clinic.com",
    manager: "Sara Ali",
    status: "Active",
    createdAt: "2024-02-12",
  },
  {
    id: 3,
    name: "West Coast Clinic - Los Angeles",
    city: "Los Angeles",
    country: "USA",
    address: "789 Sunset Blvd",
    phone: "+1 310 555 9876",
    email: "la@clinic.com",
    manager: "Mohamed Tarek",
    status: "Inactive",
    createdAt: "2024-03-01",
  },
  {
    id: 4,
    name: "Central Hospital - Houston",
    city: "Houston",
    country: "USA",
    address: "321 Texas St",
    phone: "+1 713 555 2222",
    email: "houston@clinic.com",
    manager: "Omar Khaled",
    status: "Active",
    createdAt: "2024-03-18",
  },
  {
    id: 5,
    name: "International Clinic - Dubai",
    city: "Dubai",
    country: "UAE",
    address: "Sheikh Zayed Road",
    phone: "+971 4 555 8888",
    email: "dubai@clinic.com",
    manager: "Fatima Noor",
    status: "Active",
    createdAt: "2024-04-10",
  },
];

export const patientsMock = [
  {
    id: 1,
    name: "Ahmed Ali",
    avatar: "/images/users/user-01.jpg",
    email: "ahmed.ali@example.com",
    phone: "+20 100 123 4567",
    gender: "male",
    age: 32,
    status: "active",
    dateOfBirth: "1993-05-14",
    bloodType: "A+",
    address: "Cairo, Egypt",
  },
  {
    id: 2,
    name: "John Doe",
    avatar: "/images/users/user-02.jpg",
    email: "john.doe@example.com",
    phone: "+1 202 555 0147",
    gender: "male",
    age: 45,
    status: "inactive",
    dateOfBirth: "1980-09-22",
    bloodType: "O-",
    address: "New York, USA",
  },
  {
    id: 3,
    name: "Fatima Hassan",
    avatar: "/images/users/user-03.jpg",
    email: "fatima.hassan@example.com",
    phone: "+20 109 876 5432",
    gender: "female",
    age: 28,
    status: "active",
    dateOfBirth: "1997-02-10",
    bloodType: "B+",
    address: "Alexandria, Egypt",
  },
  {
    id: 4,
    name: "Sara Mohamed",
    avatar: "/images/users/user-04.jpg",
    email: "sara.mohamed@example.com",
    phone: "+20 112 345 6789",
    gender: "female",
    age: 36,
    status: "active",
    dateOfBirth: "1989-11-03",
    bloodType: "AB+",
    address: "Giza, Egypt",
  },
  {
    id: 5,
    name: "Omar Khaled",
    avatar: "/images/users/user-02.jpg",
    email: "omar.khaled@example.com",
    phone: "+20 101 222 3344",
    gender: "male",
    age: 40,
    status: "inactive",
    dateOfBirth: "1985-07-18",
    bloodType: "A-",
    address: "Mansoura, Egypt",
  },
  {
    id: 6,
    name: "Emily Clark",
    avatar: "/images/users/user-01.jpg",
    email: "emily.clark@example.com",
    phone: "+44 7700 900123",
    gender: "female",
    age: 30,
    status: "active",
    dateOfBirth: "1995-01-25",
    bloodType: "O+",
    address: "London, UK",
  },
];

export const slotsMock = {
  slots: [
    {
      startTime: "2024-01-01T09:00:00",
      status: "AVAILABLE",
    },
    {
      startTime: "2024-01-01T10:00:00",
      status: "BOOKED",
      appointment: {
        patientName: "Ahmed Ali",
      },
    },
    {
      startTime: "2024-01-01T11:00:00",
      status: "AVAILABLE",
    },
    {
      startTime: "2024-01-01T12:00:00",
      status: "AVAILABLE",
    },
  ],
};

export const doctorDetailsMock = {
  id: 1,
  name: "Dr. Andrew Clark",
  specialization: "Anesthesiologist",
  email: "andrew@example.com",
  phone: "+17596425493",
  avatar: "https://i.pravatar.cc/150?img=12",
  status: "available",

  experience: "4+",
  appointments: 200,

  about:
    "Experienced anesthesiologist with a strong background in surgical care and patient safety.",

  stats: {
    patients: 1200,
    reviews: 320,
    rating: 4.8,
  },
};

export const patientDetailsMock = {
  id: 6,
  name: "Emily Clark",
  avatar: "/images/users/user-01.jpg",
  email: "emily.clark@example.com",
  phone: "+44 7700 900123",
  gender: "female",
  age: 30,
  status: "active",
  dateOfBirth: "1995-01-25",
  bloodType: "O+",
  address: "London, UK",

  // 🔥 PACKAGES
  packages: [
    {
      id: 1,
      name: "Physiotherapy",
      total: 10,
      used: 4,
      remaining: 6,
    },
    {
      id: 2,
      name: "Dental Care",
      total: 8,
      used: 2,
      remaining: 6,
    },
    {
      id: 3,
      name: "Cardiology Follow-up",
      total: 5,
      used: 1,
      remaining: 4,
    },
  ],

  // 🔥 SESSIONS
  sessions: [
    {
      id: 1,
      date: "2026-03-20",
      time: "10:00 AM",
      doctor: "Dr. Smith",
      branch: "Main Clinic",
      package: "Physiotherapy",
      progress: "40%",
    },
    {
      id: 2,
      date: "2026-03-22",
      time: "11:30 AM",
      doctor: "Dr. Ahmed",
      branch: "Downtown Clinic",
      package: "Physiotherapy",
      progress: "60%",
    },
    {
      id: 3,
      date: "2026-03-24",
      time: "09:00 AM",
      doctor: "Dr. John",
      branch: "Dental Center",
      package: "Dental Care",
      progress: "25%",
    },
    {
      id: 4,
      date: "2026-03-26",
      time: "02:00 PM",
      doctor: "Dr. Sarah",
      branch: "Heart Center",
      package: "Cardiology Follow-up",
      progress: "20%",
    },
  ],

  // 🔥 APPOINTMENTS
  appointments: [
    {
      id: 1,
      date: "2026-03-25",
      time: "12:00 PM",
      doctor: "Dr. John",
      branch: "Cairo Branch",
      status: "confirmed",
    },
    {
      id: 2,
      date: "2026-03-28",
      time: "03:30 PM",
      doctor: "Dr. Smith",
      branch: "Main Clinic",
      status: "pending",
    },
    {
      id: 3,
      date: "2026-04-01",
      time: "10:15 AM",
      doctor: "Dr. Ahmed",
      branch: "Downtown Clinic",
      status: "completed",
    },
    {
      id: 4,
      date: "2026-04-05",
      time: "01:00 PM",
      doctor: "Dr. Sarah",
      branch: "Heart Center",
      status: "cancelled",
    },
  ],
  diagnoses: [
    {
      id: 1,
      title: "Hypertension",
      severity: "high",
      status: "ongoing",
      date: "2026-03-20",
      doctor: "Dr. Smith",
      notes: "Requires regular monitoring and medication",
    },
    {
      id: 2,
      title: "Diabetes Type 2",
      severity: "medium",
      status: "stable",
      date: "2026-02-10",
      doctor: "Dr. Ahmed",
      notes: "Controlled with diet and insulin",
    },
    {
      id: 3,
      title: "Migraine",
      severity: "low",
      status: "resolved",
      date: "2026-01-05",
      doctor: "Dr. Sarah",
      notes: "No recent episodes",
    },
  ],
};

export const appointmentDetailsMock = {
  id: 1,
  date: "2026-03-25",
  startTime: "2026-03-25T12:00:00",
  endTime: "2026-03-25T12:30:00",
  status: "confirmed",

  patient: {
    name: "Emily Clark",
    phone: "+44 7700 900123",
  },

  doctor: {
    name: "Dr. John Smith",
  },

  branch: {
    name: "Cairo Branch",
  },

  transaction: {
    amount: "$120",
  },

  medicalRecord: {
    diagnosis: "Lower back pain due to muscle strain",
    treatment: "Physiotherapy sessions twice weekly",
    prescription: "Ibuprofen 400mg",
    notes: "Patient should avoid heavy lifting",
  },

  progress: {
    painLevel: "6/10",
    mobilityScore: "70%",
    progressNote: "Improvement observed after 2 sessions",
  },
};

export const packagesMock = [
  {
    id: 1,
    name: "Basic Physiotherapy",
    description: "Includes basic rehab sessions",
    sessions: 5,
    price: 500,
    durationDays: 30,
    status: "active",
    color: "blue",
  },
  {
    id: 2,
    name: "Advanced Physiotherapy",
    description: "Advanced treatment with specialized care",
    sessions: 10,
    price: 900,
    durationDays: 60,
    status: "active",
    color: "green",
  },
  {
    id: 3,
    name: "Post Surgery Rehab",
    description: "Recovery program after surgery",
    sessions: 15,
    price: 1400,
    durationDays: 90,
    status: "active",
    color: "purple",
  },
  {
    id: 4,
    name: "Chronic Pain Management",
    description: "Long-term pain relief program",
    sessions: 20,
    price: 1800,
    durationDays: 120,
    status: "inactive",
    color: "red",
  },
  {
    id: 5,
    name: "Athlete Recovery",
    description: "High-performance recovery sessions",
    sessions: 8,
    price: 800,
    durationDays: 45,
    status: "active",
    color: "gold",
  },
];

export const permissionsMock = [
  {
    module: "staff",
    actions: ["create", "read", "update", "delete"],
  },
  {
    module: "patients",
    actions: ["create", "read", "update", "delete"],
  },
  {
    module: "appointments",
    actions: ["create", "read", "update", "delete"],
  },
  {
    module: "billing",
    actions: ["read", "update"],
  },
  {
    module: "branches",
    actions: ["create", "read", "update", "delete"],
  },
];

export const rolesMock = [
  {
    id: 1,
    name: "Admin",
    permissions: {
      staff: ["create", "read", "update", "delete"],
      patients: ["create", "read", "update", "delete"],
      appointments: ["create", "read", "update", "delete"],
      billing: ["read", "update"],
      branches: ["create", "read", "update", "delete"],
    },
  },
  {
    id: 2,
    name: "Doctor",
    permissions: {
      patients: ["read", "update"],
      appointments: ["read", "update"],
    },
  },
  {
    id: 3,
    name: "Receptionist",
    permissions: {
      patients: ["create", "read"],
      appointments: ["create", "read"],
    },
  },
];

export const staffMock = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@example.com",
    role: "Admin",
    branch: "Main Clinic - New York",
    status: "Active",
    joinedAt: "2024-01-10",
  },
  {
    id: 2,
    name: "Emily Johnson",
    email: "emily.johnson@example.com",
    role: "Doctor",
    branch: "Downtown Center - Chicago",
    status: "Inactive",
    joinedAt: "2024-02-15",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael.brown@example.com",
    role: "Receptionist",
    branch: "West Coast Clinic - Los Angeles",
    status: "Active",
    joinedAt: "2024-03-01",
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@example.com",
    role: "Doctor",
    branch: "Central Hospital - Houston",
    status: "Active",
    joinedAt: "2024-03-18",
  },
  {
    id: 5,
    name: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    role: "Receptionist",
    branch: "International Clinic - Dubai",
    status: "Active",
    joinedAt: "2024-04-10",
  },
  {
    id: 6,
    name: "James Anderson",
    email: "james.anderson@example.com",
    role: "Admin",
    branch: "Main Clinic - New York",
    status: "Inactive",
    joinedAt: "2024-04-22",
  },
  {
    id: 7,
    name: "Olivia Thomas",
    email: "olivia.thomas@example.com",
    role: "Doctor",
    branch: "Downtown Center - Chicago",
    status: "Active",
    joinedAt: "2024-05-05",
  },
  {
    id: 8,
    name: "Daniel Taylor",
    email: "daniel.taylor@example.com",
    role: "Receptionist",
    branch: "West Coast Clinic - Los Angeles",
    status: "Active",
    joinedAt: "2024-05-20",
  },
];

export const billsMock = [
  {
    id: 1,
    title: "Appointment - John Smith",
    type: "income",
    source: "appointment",
    amount: 120,
    category: "Consultation",
    date: "2024-05-10",
  },
  {
    id: 2,
    title: "Dental Package - Emily Johnson",
    type: "income",
    source: "package",
    amount: 500,
    category: "Dental",
    date: "2024-05-12",
  },
  {
    id: 3,
    title: "Clinic Rent",
    type: "expense",
    source: "expense",
    amount: 1500,
    category: "Rent",
    date: "2024-05-01",
  },
  {
    id: 4,
    title: "Medical Supplies",
    type: "expense",
    source: "expense",
    amount: 300,
    category: "Supplies",
    date: "2024-05-08",
  },
  {
    id: 5,
    title: "Appointment - Olivia Thomas",
    type: "income",
    source: "appointment",
    amount: 90,
    category: "Checkup",
    date: "2024-05-15",
  },
];
