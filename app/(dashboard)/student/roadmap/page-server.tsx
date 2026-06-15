import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import RoadmapPageClient from "./page"; // We will rename the client component

// Actually, let's just make the main page.tsx the server wrapper and rename the client one.