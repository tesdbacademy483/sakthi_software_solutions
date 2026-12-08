// Sample content shown only while the Django API cannot be reached (for example
// when the backend is not started yet). Once the API answers, real data replaces it.
export const PHONE = "8147233804";
export const EMAIL = "sakthi@sssedu.in";
// Opens a Gmail compose window with the address filled in (works without a mail app).
export const EMAIL_LINK = "https://mail.google.com/mail/?view=cm&fs=1&to=sakthi@sssedu.in";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const course = (id, name) => ({ id, name, slug: slug(name) });

export const FALLBACK_CATEGORIES = [
  { id: 1, name: "Database", courses: ["SQL", "PL/SQL", "Oracle DBA", "RAC", "MSSQL Server DBA", "PostgreSQL DBA", "PL/PgSQL", "MySQL DBA", "MongoDB"].map((n, i) => course(i + 1, n)) },
  { id: 2, name: "Development", courses: ["Python", "Java", "PHP", "Spring Boot", "Software Testing", "Data Analyst", "VMware", "UI/UX Design"].map((n, i) => course(i + 20, n)) },
  { id: 3, name: "Cloud", courses: ["Docker", "Kubernetes", "Amazon Web Services", "DevOps Expert", "Data Engineering"].map((n, i) => course(i + 40, n)) },
];

export const FALLBACK_SERVICES = [
  { id: 1, title: "100% IT training", description: "Assured placement support for IT and non-IT candidates.", icon: "briefcase" },
  { id: 2, title: "Consulting services", description: "For freshers and experienced professionals.", icon: "users" },
  { id: 3, title: "Free career guidance", description: "One-to-one advice on the right course and role.", icon: "compass" },
  { id: 4, title: "Database support", description: "Support for MNC teams and beginners.", icon: "database" },
  { id: 5, title: "Final year projects", description: "Guided project work for engineering students.", icon: "code" },
  { id: 6, title: "Corporate training", description: "Custom batches for your company team.", icon: "building" },
];

export const FALLBACK_TRAINING = [
  { id: 1, title: "Database training", description: "Oracle, PostgreSQL, SQL Server, MySQL and MongoDB.", items_list: ["SQL", "PL/SQL", "DBA", "RAC", "PostgreSQL DBA", "MySQL DBA", "MongoDB"] },
  { id: 2, title: "Development training", description: "Programming, testing, data and design.", items_list: ["Python", "Java", "PHP", "Spring Boot", "Software Testing", "UI/UX"] },
  { id: 3, title: "Cloud computing training", description: "Containers, cloud platforms and DevOps.", items_list: ["Docker", "Kubernetes", "AWS", "DevOps Expert"] },
  { id: 4, title: "Daily job offers", description: "Fresh openings and hiring companies every day.", items_list: ["Live job updates", "Top companies", "Success stories"] },
];

export const FALLBACK_BRANCHES = [
  { id: 1, name: "Chennai", address: "[CHENNAI BRANCH ADDRESS]", phone: PHONE, email: EMAIL, latitude: "13.082700", longitude: "80.270700" },
  { id: 2, name: "Thanjavur", address: "[THANJAVUR BRANCH ADDRESS]", phone: PHONE, email: EMAIL, latitude: "10.787000", longitude: "79.137800" },
];

export const FALLBACK_FAQS = [
  { id: 1, course_name: "SQL", course_slug: "sql", course_code: "SQL", question: "What is the difference between DELETE, TRUNCATE and DROP?", answer: "DELETE removes rows one by one and can be rolled back. TRUNCATE removes all rows quickly and keeps the table. DROP removes the whole table." },
  { id: 2, course_name: "SQL", course_slug: "sql", course_code: "SQL", question: "What is the difference between WHERE and HAVING?", answer: "WHERE filters rows before grouping. HAVING filters groups after GROUP BY." },
  { id: 3, course_name: "Python", course_slug: "python", course_code: "Py", question: "What is the difference between a list and a tuple?", answer: "A list can be changed after it is created. A tuple cannot, which makes it safer for fixed data." },
  { id: 4, course_name: "Python", course_slug: "python", course_code: "Py", question: "What are decorators in Python?", answer: "A decorator is a function that wraps another function to add behaviour without changing its code." },
  { id: 5, course_name: "Java", course_slug: "java", course_code: "Jv", question: "What is the difference between JDK, JRE and JVM?", answer: "The JVM runs bytecode. The JRE is the JVM plus libraries. The JDK adds the compiler and tools." },
  { id: 6, course_name: "Docker", course_slug: "docker", course_code: "Dk", question: "What is the difference between an image and a container?", answer: "An image is a read-only template. A container is a running instance of an image." },
];

export const FALLBACK_POSTS = [
  { id: 1, course_name: "SQL", course_slug: "sql", course_code: "SQL", slug: "how-to-start-a-career-as-a-database-administrator", title: "How to start a career as a database administrator", excerpt: "A simple path from SQL basics to a DBA role.", author: "Sakthi Software Solutions", created_at: "2026-12-01T00:00:00Z", content: "Start with SQL. Learn SELECT, joins, grouping and subqueries.\n\nNext learn one database deeply, then performance tuning and high availability." },
  { id: 2, course_name: "Python", course_slug: "python", course_code: "Py", slug: "python-projects-that-help-you-get-hired", title: "Python projects that help you get hired", excerpt: "Three small projects that show real skill.", author: "Sakthi Software Solutions", created_at: "2026-12-02T00:00:00Z", content: "Build a small web app with a database behind it.\n\nWrite an automation script that saves someone time.\n\nAnalyse a public data set and explain your findings." },
];

export const FALLBACK_VIDEOS = [];
