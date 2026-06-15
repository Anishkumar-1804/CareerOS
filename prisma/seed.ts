import { PrismaClient, Role, ReadinessLevel, RiskFactor } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding CareerOS database...");

  // 1. Create Departments
  const csDept = await prisma.department.upsert({
    where: { code: "CSE" },
    update: {},
    create: { name: "Computer Science Engineering", code: "CSE" },
  });

  const eceDept = await prisma.department.upsert({
    where: { code: "ECE" },
    update: {},
    create: { name: "Electronics & Communication", code: "ECE" },
  });

  // 2. Create Admin User
  const adminPassword = await hash("admin123", 10);
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@careeros.edu" },
    update: {},
    create: {
      email: "admin@careeros.edu",
      passwordHash: adminPassword,
      role: Role.ADMIN,
      admin: {
        create: {
          firstName: "System",
          lastName: "Administrator",
        },
      },
    },
  });

  // 3. Create Placement Officer User
  const officerPassword = await hash("officer123", 10);
  const officerUser = await prisma.user.upsert({
    where: { email: "officer@careeros.edu" },
    update: {},
    create: {
      email: "officer@careeros.edu",
      passwordHash: officerPassword,
      role: Role.PLACEMENT_OFFICER,
      officer: {
        create: {
          firstName: "Sarah",
          lastName: "Johnson",
          departmentId: csDept.id,
        },
      },
    },
  });

  // 4. Create Student Users
  const studentPassword = await hash("student123", 10);

  // Student 1: High Performer (Placement Ready)
  const student1User = await prisma.user.create({
    include: { student: true },
    data: {
      email: "aarav.sharma@careeros.edu",
      passwordHash: studentPassword,
      role: Role.STUDENT,
      student: {
        create: {
          firstName: "Aarav",
          lastName: "Sharma",
          departmentId: csDept.id,
          phone: "+91 98765 43210",
          location: "Bangalore, India",
          linkedinUrl: "https://linkedin.com/in/aaravsharma",
          githubUrl: "https://github.com/aaravsharma",
          portfolioUrl: "https://aaravsharma.dev",
          profileCompleteness: 95,
          college: "Institute of Technology",
          degree: "B.Tech",
          graduationYear: 2025,
          cgpa: 8.8,
          backlogs: 0,
          readinessScore: 85,
          readinessLevel: ReadinessLevel.PLACEMENT_READY,
          hiringProbability: 0.88,
          atsScore: 92,
          skills: {
            create: [
              { name: "React", category: "Framework", proficiency: 5 },
              { name: "Node.js", category: "Technical", proficiency: 4 },
              { name: "TypeScript", category: "Technical", proficiency: 4 },
              { name: "PostgreSQL", category: "Tool", proficiency: 4 },
              { name: "System Design", category: "Technical", proficiency: 3 },
            ],
          },
          projects: {
            create: [
              {
                title: "SaaS Analytics Dashboard",
                description: "Real-time analytics platform with role-based access and data visualization.",
                url: "https://github.com/aaravsharma/saas-dashboard",
                technologies: ["Next.js", "Tailwind CSS", "Prisma", "Recharts"],
              },
              {
                title: "AI Resume Parser",
                description: "NLP-based tool to extract skills and experience from PDF resumes.",
                url: "https://github.com/aaravsharma/resume-parser",
                technologies: ["Python", "OpenAI API", "FastAPI"],
              },
            ],
          },
          certifications: {
            create: [
              {
                name: "AWS Certified Cloud Practitioner",
                issuer: "Amazon Web Services",
                issueDate: new Date("2024-01-15"),
                credentialId: "AWS-12345",
                url: "https://aws.amazon.com/verification",
              },
            ],
          },
        },
      },
    },
  });

  // Student 2: At-Risk (Needs Attention)
  const student2User = await prisma.user.create({
    data: {
      email: "rohan.mehta@careeros.edu",
      passwordHash: studentPassword,
      role: Role.STUDENT,
      student: {
        create: {
          firstName: "Rohan",
          lastName: "Mehta",
          departmentId: csDept.id,
          phone: "+91 87654 32109",
          location: "Mumbai, India",
          profileCompleteness: 45,
          college: "Institute of Technology",
          degree: "B.Tech",
          graduationYear: 2025,
          cgpa: 6.2,
          backlogs: 2,
          readinessScore: 34,
          readinessLevel: ReadinessLevel.HIGH_RISK,
          hiringProbability: 0.25,
          atsScore: 45,
          riskFactors: [RiskFactor.LOW_CGPA, RiskFactor.MISSING_PROJECTS, RiskFactor.POOR_PROFILE_COMPLETION],
          skills: {
            create: [
              { name: "Java", category: "Technical", proficiency: 2 },
              { name: "HTML", category: "Technical", proficiency: 3 },
            ],
          },
          projects: {
            create: [
              {
                title: "Library Management System",
                description: "Basic console-based Java application.",
                technologies: ["Java", "MySQL"],
              },
            ],
          },
        },
      },
    },
  });

  // Student 3: Improving (Mid-tier)
  const student3User = await prisma.user.create({
    data: {
      email: "priya.singh@careeros.edu",
      passwordHash: studentPassword,
      role: Role.STUDENT,
      student: {
        create: {
          firstName: "Priya",
          lastName: "Singh",
          departmentId: eceDept.id,
          phone: "+91 76543 21098",
          location: "Delhi, India",
          linkedinUrl: "https://linkedin.com/in/priyasingh",
          profileCompleteness: 70,
          college: "Institute of Technology",
          degree: "B.Tech",
          graduationYear: 2025,
          cgpa: 7.4,
          backlogs: 0,
          readinessScore: 62,
          readinessLevel: ReadinessLevel.IMPROVING,
          hiringProbability: 0.55,
          atsScore: 68,
          riskFactors: [RiskFactor.NO_CERTIFICATIONS],
          skills: {
            create: [
              { name: "Python", category: "Technical", proficiency: 4 },
              { name: "Machine Learning", category: "Technical", proficiency: 3 },
              { name: "Pandas", category: "Tool", proficiency: 3 },
              { name: "Communication", category: "Soft", proficiency: 4 },
            ],
          },
          projects: {
            create: [
              {
                title: "Customer Churn Prediction",
                description: "ML model to predict customer churn using historical data.",
                technologies: ["Python", "Scikit-learn", "Pandas"],
              },
            ],
          },
          achievements: {
            create: [
              {
                title: "2nd Runner Up",
                description: "National Level Hackathon on AI in Healthcare",
                date: new Date("2023-11-10"),
                type: "Hackathon",
              },
            ],
          },
        },
      },
    },
  });

  // 5. Generate AI Analyses for Student 1
  const student1Id = student1User.student!.id;
  await prisma.aIAnalysis.create({
    data: {
      studentId: student1Id,
      type: "RECRUITER_PERSPECTIVE",
      summary: "Strong Hire for Mid-Level Full Stack Roles",
      strengths: [
        "Exceptional project portfolio with 2 production-grade applications.",
        "Strong foundation in modern web ecosystem (Next.js, TypeScript).",
        "High profile completeness indicates proactiveness and attention to detail.",
      ],
      weaknesses: [
        "Lacks deep cloud deployment experience (AWS/GCP beyond practitioner).",
        "No formal contributions to major open-source projects.",
      ],
      recommendations: [
        "Recommend for Full Stack Developer or Software Engineer roles.",
        "Suggest 30-day upskilling in advanced System Design before final interviews.",
      ],
      metadata: {
        verdict: "Strong Hire for Mid-Level Full Stack Roles",
        confidence: 88,
        riskFactors: ["Limited open-source contributions", "No advanced cloud architecture experience"],
      },
    },
  });

  await prisma.readinessReport.create({
    data: {
      studentId: student1Id,
      score: 85,
      level: ReadinessLevel.PLACEMENT_READY,
      academicScore: 88,
      skillsScore: 90,
      projectsScore: 85,
      resumeScore: 92,
      reasoning: "Strong academic performance combined with highly relevant, modern tech stack projects. AWS certification adds significant value. Minor gap in advanced system design knowledge.",
    },
  });

  console.log("✅ Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });