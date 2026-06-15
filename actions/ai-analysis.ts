"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { cleanJsonResponse } from "@/lib/utils";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// --- Types ---
export interface RecruiterPerspectiveResult {
  verdict: string;
  confidence: number;
  strengths: string[];
  concerns: string[];
  riskFactors: string[];
  finalRecommendation: string;
}

export interface SkillGapResult {
  targetRole: string;
  matchPercentage: number;
  missingSkills: string[];
  recommendedSkills: string[];
  roleCompatibility: Record<string, number>;
}

// --- Server Actions ---

/**
 * Generates a Recruiter Perspective evaluation for a student.
 * Simulates how a hiring manager or technical recruiter would view the candidate.
 */
export async function generateRecruiterPerspective(studentId: string): Promise<RecruiterPerspectiveResult> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({ 
    where: { id: session.user.id },
    include: { student: true }
  });
  if (!user?.student) throw new Error("Student profile not found");
  
  studentId = user.student.id;

  // Fetch comprehensive student data
  const student = await prisma.student.findUnique({
    where: { id: user.student.id },
    include: {
      skills: true,
      projects: true,
      certifications: true,
      readinessReports: { orderBy: { createdAt: "desc" }, take: 1 },
      department: true,
    },
  });

  if (!student) throw new Error("Student not found");

  const prompt = `
    Act as a senior technical recruiter and hiring manager at a top-tier tech company. 
    Evaluate the following candidate profile for software engineering roles.
    
    Candidate Profile:
    - Name: ${student.firstName} ${student.lastName}
    - Degree: ${student.degree} in ${student.department.name}
    - CGPA: ${student.cgpa}
    - Graduation Year: ${student.graduationYear}
    - Skills: ${student.skills.map(s => s.name).join(", ")}
    - Projects: ${student.projects.map(p => `${p.title} (${p.technologies.join(", ")})`).join("; ")}
    - Certifications: ${student.certifications.map(c => c.name).join(", ") || "None"}
    - Current Readiness Score: ${student.readinessScore}/100
    
    Provide a structured JSON response with the following fields:
    {
      "verdict": "A concise, professional hiring verdict (e.g., 'Strong Hire for Mid-Level Roles', 'Potential Hire with Reservations')",
      "confidence": number (0-100, representing your confidence in this verdict),
      "strengths": string[] (3 distinct, specific strengths based on the profile),
      "concerns": string[] (2-3 specific concerns or gaps),
      "riskFactors": string[] (2 specific risk factors for hiring this candidate),
      "finalRecommendation": "A 1-2 sentence actionable recommendation for the candidate or the hiring team"
    }
    
    Ensure the tone is professional, objective, and reflects real-world recruiter evaluation criteria.
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    
    const response = await model.generateContent(prompt);
    const cleanedText = cleanJsonResponse(response.response.text());
    const result = JSON.parse(cleanedText || "{}") as RecruiterPerspectiveResult;

    // Save to database for caching and history
    await prisma.aIAnalysis.create({
      data: {
        studentId,
        type: "RECRUITER_PERSPECTIVE",
        summary: result.verdict,
        strengths: result.strengths,
        weaknesses: result.concerns,
        recommendations: [result.finalRecommendation],
        metadata: result as any,
      },
    });

    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate recruiter perspective. Please try again.");
  }
}

/**
 * Analyzes skill gaps between a student's current profile and industry requirements for target roles.
 */
export async function analyzeSkillGap(studentId: string, targetRoles: string[]): Promise<SkillGapResult[]> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({ 
    where: { id: session.user.id },
    include: { student: true }
  });
  if (!user?.student) throw new Error("Student profile not found");
  
  studentId = user.student.id;

  const student = await prisma.student.findUnique({
    where: { id: user.student.id },
    include: { skills: true },
  });

  if (!student) throw new Error("Student not found");

  const currentSkills = student.skills.map(s => s.name.toLowerCase());

  const prompt = `
    Act as a tech industry career coach and skills analyst.
    Current candidate skills: ${currentSkills.join(", ")}
    Target roles: ${targetRoles.join(", ")}
    
    For each target role, analyze the skill gap based on current industry standards (2024-2025).
    Return a JSON array of objects, one for each target role, with this structure:
    [
      {
        "targetRole": "string",
        "matchPercentage": number (0-100),
        "missingSkills": string[] (top 3-4 critical missing skills),
        "recommendedSkills": string[] (top 2-3 skills to learn next to bridge the gap),
        "roleCompatibility": { "Frontend Developer": number, "Backend Developer": number, "Data Analyst": number } (scores 0-100 for adjacent roles)
      }
    ]
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    
    const response = await model.generateContent(prompt);
    const cleanedText = cleanJsonResponse(response.response.text());
    const parsed = JSON.parse(cleanedText || "{}");
    return parsed.results || parsed; // Handle potential wrapper
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze skill gaps.");
  }
}

/**
 * Generates a 30-60-90-120 day career roadmap based on AI analysis.
 */
export async function generateCareerRoadmap(studentId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: { skills: true, projects: true, readinessReports: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  if (!student) throw new Error("Student not found");

  const prompt = `
    Act as an elite career coach for software engineering students.
    Student Profile: CGPA ${student.cgpa}, Skills: ${student.skills.map(s => s.name).join(", ")}, Projects: ${student.projects.length}.
    Current Readiness: ${student.readinessReports[0]?.score || 50}/100.
    
    Generate a structured 120-day career roadmap to maximize placement readiness.
    Return JSON format:
    {
      "roadmap": [
        {
          "phase": "Days 1-30",
          "focus": "string (e.g., Foundation & Resume)",
          "learningGoals": string[],
          "projectMilestones": string[],
          "certifications": string[]
        },
        // ... repeat for Days 31-60, Days 61-90, Days 91-120
      ],
      "interviewPrep": string[],
      "expectedOutcome": "string"
    }
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    
    const response = await model.generateContent(prompt);
    const cleanedText = cleanJsonResponse(response.response.text());
    return JSON.parse(cleanedText || "{}");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate career roadmap.");
  }
}