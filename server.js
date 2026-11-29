const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ---------- Data 1 : Employees ----------
const emp = (id, department, project, hours) => ({
  employee: { id, department },
  project: { name: project },
  work: { hours },
});

const data1 = {
  page: 1,
  per_page: 5,
  total: 20,
  total_pages: 4,
  data: [
    emp(101, "IT", "Website Development", 8),
    emp(102, "HR", "Recruitment Portal", 6),
    emp(103, "IT", "Website Development", 10),
    emp(104, "IT", "Mobile Application", 7),
    emp(105, "IT", "Website Development", 6),
    emp(106, "Finance", "Budget Management", 9),
    emp(107, "IT", "Website Development", 12),
    emp(108, "HR", "Employee Management", 5),
    emp(109, "IT", "Mobile Application", 8),
    emp(110, "Sales", "Customer Portal", 7),
    emp(111, "IT", "Website Development", 9),
    emp(112, "Finance", "Budget Management", 6),
    emp(113, "IT", "Website Development", 11),
    emp(114, "HR", "Recruitment Portal", 8),
    emp(115, "IT", "Mobile Application", 10),
    emp(116, "Sales", "Customer Portal", 9),
    emp(117, "IT", "Website Development", 7),
    emp(118, "Finance", "Budget Management", 10),
    emp(119, "IT", "Website Development", 5),
    emp(120, "HR", "Employee Management", 7),
  ],
};

// ---------- Data 2 : Students ----------
const stu = (id, city, name, category, pct) => ({
  student: { id, city },
  course: { name, category },
  progress: { completion_percentage: pct },
});

const data2 = {
  page: 1,
  per_page: 5,
  total: 20,
  total_pages: 4,
  data: [
    stu(101, "Bengaluru", "Java Programming", "Programming", 80),
    stu(102, "Delhi", "Web Development", "Development", 65),
    stu(103, "Bengaluru", "Python Basics", "Programming", 90),
    stu(104, "Mumbai", "Java Programming", "Programming", 70),
    stu(105, "Bengaluru", "Spring Boot", "Programming", 60),
    stu(106, "Pune", "Data Science", "Analytics", 75),
    stu(107, "Bengaluru", "Java Programming", "Programming", 100),
    stu(108, "Delhi", "Spring Boot", "Programming", 85),
    stu(109, "Bengaluru", "React JS", "Development", 55),
    stu(110, "Mumbai", "Data Science", "Analytics", 90),
    stu(111, "Bengaluru", "Python Basics", "Programming", 70),
    stu(112, "Pune", "Java Programming", "Programming", 45),
    stu(113, "Bengaluru", "Spring Boot", "Programming", 95),
    stu(114, "Delhi", "React JS", "Development", 80),
    stu(115, "Bengaluru", "Java Programming", "Programming", 50),
    stu(116, "Mumbai", "Python Basics", "Programming", 65),
    stu(117, "Bengaluru", "Data Science", "Analytics", 88),
    stu(118, "Pune", "Spring Boot", "Programming", 72),
    stu(119, "Bengaluru", "Java Programming", "Programming", 40),
    stu(120, "Delhi", "Data Science", "Analytics", 92),
  ],
};

function paginate(records, req, res) {
    const page = Number(req.query.page) || 1;
    const per_page = 5;

    const total = records.length;
    const total_pages = Math.ceil(total / per_page);

    // Calculate which records to return
    const start = (page - 1) * per_page;
    const end = start + per_page;

    const data = records.slice(start, end);

    res.json({
        page,
        per_page,
        total,
        total_pages,
        data
    });
}

// ---------- Routes ----------
app.get("/api/hackerrank/v1", (req, res) => 
{
   paginate(data1.data, req, res);
});
app.get("/api/hackerrank/v2", (req, res) => 
{
   paginate(data2.data, req, res);
});

// Unknown route
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
