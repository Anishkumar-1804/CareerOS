"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { cleanJsonResponse } from "@/lib/utils";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// --- Types ---
export interface ResumeAnalysisResult {
  atsScore: number;
  missingKeywords: string[];
  formattingIssues: string[];
  strengths: string[];
  weaknesses: string[];
  extractedSkills: { name: string; category: string }[];
  recommendations: string[];
}

/**
 * Uploads a resume to Cloudinary and triggers AI-powered ATS analysis.
 */
export async function uploadAndAnalyzeResume(
  studentId: string,
  formData: FormData
): Promise<{ success: boolean; message: string; analysis?: ResumeAnalysisResult }> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({ 
    where: { id: session.user.id },
    include: { student: true }
  });
  if (!user?.student) throw new Error("Student profile not found");
  
  // Override studentId with the securely fetched one
  studentId = user.student.id;

  const file = formData.get("resume") as File;
  if (!file || file.size === 0) {
    throw new Error("No file provided");
  }

  // Validate file type and size (max 5MB)
  if (!file.type.includes("pdf")) {
    throw new Error("Only PDF files are allowed");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("File size must be less than 5MB");
  }

  try {
    // 1. Convert File to Buffer/Base64 for Cloudinary
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64File = `data:${file.type};base64,${buffer.toString("base64")}`;

    let fileUrl = "https://mock-resume-url.com/resume.pdf";
    
    // 2. Upload to Cloudinary only if configured
    if (process.env.CLOUDINARY_API_KEY) {
      const uploadResponse = await new Promise<any>((resolve, reject) => {
        cloudinary.uploader.upload(
          base64File,
          {
            folder: "careeros/resumes",
            resource_type: "raw",
            format: "pdf",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
      });
      fileUrl = uploadResponse.secure_url;
    }

    // 3. Extract text from PDF using Cloudinary's raw text extraction or a dedicated parser
    // For this example, we'll simulate the extracted text. In production, use a library like 'pdf-parse' 
    // or Cloudinary's OCR add-on, or send the file directly to an AI model that supports file uploads.
    const extractedText = await simulatePdfTextExtraction(file);

    // 4. AI ATS Analysis
    const analysis = await analyzeResumeWithAI(extractedText);

    // 5. Save to Database
    const newVersion = await prisma.resume.count({ where: { studentId } }) + 1;
    
    await prisma.resume.create({
      data: {
        studentId,
        fileUrl: fileUrl,
        fileName: file.name,
        version: newVersion,
        parsedData: analysis as any,
      },
    });

    // Update student's ATS score
    await prisma.student.update({
      where: { id: studentId },
      data: { atsScore: analysis.atsScore },
    });

    // Create notification for the student
    await prisma.notification.create({
      data: {
        userId: session.user.id,
        title: "Resume Analysis Complete",
        message: `Your resume scored ${analysis.atsScore}/100 on the ATS checker. View recommendations to improve.`,
        type: "RESUME_UPDATE",
      },
    });

    return {
      success: true,
      message: "Resume uploaded and analyzed successfully",
      analysis,
    };
  } catch (error) {
    console.error("Resume upload/analysis error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to process resume",
    };
  }
}

/**
 * Simulates PDF text extraction. 
 * In production, replace this with actual PDF parsing (e.g., pdf-parse, or AI file upload).
 */
async function simulatePdfTextExtraction(file: File): Promise<string> {
  // Mock extraction for demonstration purposes
  return `
    AARAV SHARMA
    Bangalore, India | aarav.sharma@email.com | +91 98765 43210
    LinkedIn: linkedin.com/in/aaravsharma | GitHub: github.com/aaravsharma

    EDUCATION
    B.Tech in Computer Science Engineering, Institute of Technology
    Graduation: 2025 | CGPA: 8.8/10.0

    SKILLS
    Technical: React, Node.js, TypeScript, PostgreSQL, Next.js, Python
    Tools: Git, Docker, AWS, Figma
    Soft Skills: Problem Solving, Team Leadership, Communication

    EXPERIENCE
    Software Engineering Intern | TechCorp Inc. | Jun 2024 - Aug 2024
    - Developed and maintained 3 core features for the internal analytics dashboard using React and TypeScript.
    - Optimized database queries in PostgreSQL, reducing load times by 25%.
    - Collaborated with a team of 5 engineers in an Agile environment.

    PROJECTS
    SaaS Analytics Dashboard | Next.js, Tailwind CSS, Prisma, Recharts
    - Built a real-time analytics platform with role-based access control.
    - Implemented data visualization charts handling 10k+ data points efficiently.
    
    AI Resume Parser | Python, OpenAI API, FastAPI
    - Created an NLP-based tool to extract skills and experience from PDF resumes.
    - Achieved 92% accuracy in entity recognition for technical skills.

    CERTIFICATIONS
    - AWS Certified Cloud Practitioner (2024)
  `;
}

/**
 * Sends extracted resume text to Gemini for comprehensive ATS analysis.
 */
async function analyzeResumeWithAI(resumeText: string): Promise<ResumeAnalysisResult> {
  const prompt = `
    Act as an expert Applicant Tracking System (ATS) scanner and senior technical recruiter.
    Analyze the following resume text for a Software Engineering / Full Stack Developer role.
    
    Resume Text:
    """${resumeText}"""
    
    Provide a structured JSON response with the following fields:
    {
      "atsScore": number (0-100, be realistic, 70-85 is good for strong resumes),
      "missingKeywords": string[] (top 3-5 industry-standard keywords missing for a SWE role, e.g., "CI/CD", "System Design", "Testing"),
      "formattingIssues": string[] (max 2, e.g., "Lacks quantifiable metrics in one section", "Contact info could be more prominent"),
      "strengths": string[] (2-3 specific strengths of this resume),
      "weaknesses": string[] (2-3 specific weaknesses or areas for improvement),
      "extractedSkills": [{"name": "string", "category": "Technical" | "Tool" | "Soft"}],
      "recommendations": string[] (3 actionable tips to improve the ATS score)
    }
    
    Ensure the output is valid JSON only, no markdown formatting or additional text.
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    
    const result = await model.generateContent(prompt);
    const cleanedText = cleanJsonResponse(result.response.text());
    const parsedResult = JSON.parse(cleanedText || "{}") as ResumeAnalysisResult;
    return parsedResult;
  } catch (error) {
    console.error("Gemini Resume Analysis Error:", error);
    throw new Error("Failed to analyze resume with AI");
  }
}