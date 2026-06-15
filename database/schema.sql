-- CareerOS - AI Employability Intelligence Platform
-- Complete MySQL 8.0 Schema
-- Run this file in your MySQL client (e.g., MySQL Workbench, DBeaver, or command line) to initialize the database.

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS careeros CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE careeros;

-- 2. Tables (Enums are defined inline in MySQL)

CREATE TABLE User (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    email VARCHAR(255) UNIQUE NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    role ENUM('STUDENT', 'PLACEMENT_OFFICER', 'ADMIN') NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    lastLogin TIMESTAMP NULL,
    INDEX idx_user_email (email)
);

CREATE TABLE Department (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(255) UNIQUE NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE Student (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    userId VARCHAR(36) UNIQUE NOT NULL,
    departmentId VARCHAR(36) NOT NULL,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NULL,
    location VARCHAR(255) NULL,
    linkedinUrl VARCHAR(500) NULL,
    githubUrl VARCHAR(500) NULL,
    portfolioUrl VARCHAR(500) NULL,
    profilePicture VARCHAR(500) NULL,
    profileCompleteness INT DEFAULT 0,
    college VARCHAR(255) NOT NULL,
    degree VARCHAR(100) NOT NULL,
    graduationYear INT NOT NULL,
    cgpa DECIMAL(4,2) NOT NULL,
    backlogs INT DEFAULT 0,
    readinessScore INT DEFAULT 0,
    readinessLevel ENUM('EXCELLENT', 'PLACEMENT_READY', 'IMPROVING', 'NEEDS_ATTENTION', 'HIGH_RISK') DEFAULT 'NEEDS_ATTENTION',
    hiringProbability DECIMAL(5,4) DEFAULT 0.0000,
    atsScore INT DEFAULT 0,
    riskFactors JSON NULL, -- Stores array of strings mapping to RiskFactor enum
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (departmentId) REFERENCES Department(id) ON DELETE RESTRICT,
    INDEX idx_student_dept (departmentId),
    INDEX idx_student_readiness (readinessLevel)
);

CREATE TABLE PlacementOfficer (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    userId VARCHAR(36) UNIQUE NOT NULL,
    departmentId VARCHAR(36) NULL,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (departmentId) REFERENCES Department(id) ON DELETE SET NULL
);

CREATE TABLE Admin (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    userId VARCHAR(36) UNIQUE NOT NULL,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE
);

CREATE TABLE Skill (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    proficiency INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_skill_student (studentId)
);

CREATE TABLE Project (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    url VARCHAR(500) NULL,
    technologies JSON NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_project_student (studentId)
);

CREATE TABLE Certification (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    issueDate DATE NOT NULL,
    expiryDate DATE NULL,
    credentialId VARCHAR(255) NULL,
    url VARCHAR(500) NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_cert_student (studentId)
);

CREATE TABLE Achievement (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    type VARCHAR(100) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_achieve_student (studentId)
);

CREATE TABLE Resume (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    fileUrl VARCHAR(500) NOT NULL,
    fileName VARCHAR(255) NOT NULL,
    version INT DEFAULT 1,
    parsedData JSON NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_resume_student (studentId)
);

CREATE TABLE AIAnalysis (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    type VARCHAR(100) NOT NULL,
    summary TEXT NOT NULL,
    strengths JSON NULL,
    weaknesses JSON NULL,
    recommendations JSON NULL,
    metadata JSON NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_ai_student (studentId, type)
);

CREATE TABLE ReadinessReport (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    score INT NOT NULL,
    level ENUM('EXCELLENT', 'PLACEMENT_READY', 'IMPROVING', 'NEEDS_ATTENTION', 'HIGH_RISK') NOT NULL,
    academicScore DECIMAL(5,2) NOT NULL,
    skillsScore DECIMAL(5,2) NOT NULL,
    projectsScore DECIMAL(5,2) NOT NULL,
    resumeScore DECIMAL(5,2) NOT NULL,
    reasoning TEXT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_report_student (studentId)
);

CREATE TABLE HiringPrediction (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    probability DECIMAL(5,4) NOT NULL,
    confidence DECIMAL(5,4) NOT NULL,
    reasoning TEXT NOT NULL,
    targetRoles JSON NOT NULL,
    expectedOutcome TEXT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_hiring_student (studentId)
);

CREATE TABLE Recommendation (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    studentId VARCHAR(36) NOT NULL,
    category VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR(20) NOT NULL,
    isCompleted BOOLEAN DEFAULT FALSE,
    dueDate DATE NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES Student(id) ON DELETE CASCADE,
    INDEX idx_rec_student (studentId, isCompleted)
);

CREATE TABLE Notification (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    userId VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(100) NOT NULL,
    isRead BOOLEAN DEFAULT FALSE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    INDEX idx_notif_user (userId, isRead)
);

CREATE TABLE ActivityLog (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    userId VARCHAR(36) NOT NULL,
    action VARCHAR(255) NOT NULL,
    entity VARCHAR(100) NULL,
    entityId VARCHAR(36) NULL,
    ipAddress VARCHAR(50) NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    INDEX idx_log_user (userId)
);

-- 3. Seed Data (Optional: Run this to get started immediately)
INSERT INTO Department (id, name, code) VALUES 
('dept-cse-001', 'Computer Science Engineering', 'CSE'),
('dept-ece-001', 'Electronics & Communication', 'ECE');

-- Note: For full seed data (Users, Students, etc.), it is highly recommended to use `npm run db:seed` 
-- via the Prisma seed script, as it handles password hashing (bcrypt) and complex JSON relations safely.