"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function chatWithAICoach(history: { role: string; content: string }[], newMessage: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({ 
    where: { id: session.user.id },
    include: { student: true }
  });

  if (!user?.student) throw new Error("Student profile not found");

  const student = await prisma.student.findUnique({
    where: { id: user.student.id },
    include: {
      skills: true,
      projects: true,
      department: true,
    },
  });

  if (!student) throw new Error("Student not found");

  const prompt = `
    Act as a professional AI Career Coach for ${student.firstName} ${student.lastName}, a ${student.degree} student in ${student.department.name}.
    Current Skills: ${student.skills.map((s) => s.name).join(", ")}.
    Current Projects: ${student.projects.map((p) => p.title).join(", ")}.
    
    The user is asking: "${newMessage}"
    
    RULES:
    1. Answer accurately and ONLY about CareerOS, the student's career, resume, skills, or interviews.
    2. Be concise, professional, and encouraging.
    3. DO NOT ask outbound questions to the user at the end of your response. Just provide the information or advice.
    4. Keep your answer under 3-4 short sentences.
  `;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
    const response = await model.generateContent(prompt);
    
    // Save chat context if needed in the future, for now just return text
    return response.response.text().trim();
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw new Error("Failed to communicate with AI Career Coach.");
  }
}
