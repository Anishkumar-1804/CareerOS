"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { cleanJsonResponse } from "@/lib/utils";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface RoadmapPhase {
  phase: string;
  focus: string;
  learningGoals: string[];
  projectMilestones: string[];
  certifications: string[];
}

export interface RoadmapResult {
  roadmap: RoadmapPhase[];
  interviewPrep: string[];
  expectedOutcome: string;
}

/**
 * Generates a personalized 120-day career roadmap for a student.
 */
export async function generateRoadmap(studentId: string): Promise<RoadmapResult> {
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
    include: {
      skills: true,
      projects: true,
      certifications: true,
      readinessReports: { orderBy: { createdAt: "desc" }, take: 1 },
      department: true,
    },
  });

  if (!student) throw new Error("Student not found");

  const currentSkills = student.skills.map(s => s.name).join(", ");
  const currentProjects = student.projects.map(p => p.title).join(", ");
  const readiness = student.readinessReports[0]?.score || student.readinessScore;

  const prompt = `
    Act as an elite tech career coach and hiring manager.
    Create a highly actionable, specific 120-day career roadmap for a ${student.degree} student in ${student.department.name}.
    
    Current Profile:
    - CGPA: ${student.cgpa}
    - Skills: ${currentSkills || "None listed"}
    - Projects: ${currentProjects || "None listed"}
    - Certifications: ${student.certifications.length > 0 ? student.certifications.map(c => c.name).join(", ") : "None"}
    - Current Readiness Score: ${readiness}/100
    
    Goal: Maximize placement readiness for Software Engineering / Tech roles.
    
    Return a STRICT JSON object with this exact structure:
    {
      "roadmap": [
        {
          "phase": "Days 1-30",
          "focus": "Short title (e.g., Foundation & Resume Polish)",
          "learningGoals": ["Goal 1", "Goal 2"],
          "projectMilestones": ["Milestone 1", "Milestone 2"],
          "certifications": ["Cert 1 or 'None'"]
        },
        {
          "phase": "Days 31-60",
          "focus": "Short title",
          "learningGoals": ["Goal 1", "Goal 2"],
          "projectMilestones": ["Milestone 1", "Milestone 2"],
          "certifications": ["Cert 1 or 'None'"]
        },
        {
          "phase": "Days 61-90",
          "focus": "Short title",
          "learningGoals": ["Goal 1", "Goal 2"],
          "projectMilestones": ["Milestone 1", "Milestone 2"],
          "certifications": ["Cert 1 or 'None'"]
        },
        {
          "phase": "Days 91-120",
          "focus": "Short title",
          "learningGoals": ["Goal 1", "Goal 2"],
          "projectMilestones": ["Milestone 1", "Milestone 2"],
          "certifications": ["Cert 1 or 'None'"]
        }
      ],
      "interviewPrep": ["Tip 1", "Tip 2", "Tip 3"],
      "expectedOutcome": "A 1-2 sentence description of where the student will be after 120 days."
    }
    
    Ensure recommendations are realistic, specific to their current skill level, and highly actionable. Do not include markdown formatting, return pure JSON.
  `;

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    
    const response = await model.generateContent(prompt);
    const cleanedText = cleanJsonResponse(response.response.text());
    const result = JSON.parse(cleanedText || "{}") as RoadmapResult;
    
    // Save to DB as a recommendation/analysis record
    await prisma.aIAnalysis.create({
      data: {
        studentId,
        type: "CAREER_ROADMAP",
        summary: `120-Day Roadmap generated (Readiness: ${readiness})`,
        strengths: result.roadmap.map(r => r.focus),
        weaknesses: [],
        recommendations: result.interviewPrep,
        metadata: result as any,
      },
    });

    return result;
  } catch (error) {
    console.error("Gemini Roadmap Generation Error:", error);
    throw new Error("Failed to generate career roadmap. Please try again.");
  }
}