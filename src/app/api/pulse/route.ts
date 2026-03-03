import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export const dynamic = "force-dynamic";

// GET pulse by team slug (public)
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "Slug required" }, { status: 400 });
  
  const team = await prisma.team.findUnique({
    where: { slug },
    include: {
      pulses: {
        where: { status: "open" },
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { _count: { select: { responses: true } } },
      },
    },
  });
  
  if (!team) return NextResponse.json({ error: "Team not found" }, { status: 404 });
  
  return NextResponse.json({
    teamName: team.name,
    pulse: team.pulses[0] || null,
  });
}

// POST a response (public)
export async function POST(req: NextRequest) {
  const { pulseId, score, comment, fingerprint } = await req.json();
  
  if (!pulseId || !score || score < 1 || score > 5) {
    return NextResponse.json({ error: "Valid pulseId and score (1-5) required" }, { status: 400 });
  }
  
  // Create a hash from fingerprint for anonymity
  const respondentHash = crypto
    .createHash("sha256")
    .update(fingerprint || req.headers.get("x-forwarded-for") || "anonymous")
    .digest("hex")
    .slice(0, 16);
  
  // Check if already responded
  const existing = await prisma.response.findUnique({
    where: { pulseId_respondentHash: { pulseId, respondentHash } },
  });
  
  if (existing) {
    return NextResponse.json({ error: "You already submitted this week!" }, { status: 409 });
  }
  
  await prisma.response.create({
    data: {
      pulseId,
      score,
      comment: comment || null,
      respondentHash,
    },
  });
  
  return NextResponse.json({ success: true });
}
