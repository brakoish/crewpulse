import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  const teamId = req.nextUrl.searchParams.get("teamId");
  if (!teamId) return NextResponse.json({ error: "teamId required" }, { status: 400 });
  
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  
  const team = await prisma.team.findFirst({ where: { id: teamId, ownerId: user.id } });
  if (!team) return NextResponse.json({ error: "Team not found" }, { status: 404 });
  
  const pulses = await prisma.pulse.findMany({
    where: { teamId },
    orderBy: { startDate: "desc" },
    take: 12,
    include: {
      responses: { select: { score: true, comment: true, createdAt: true } },
    },
  });
  
  const results = pulses.map((p: any) => {
    const scores = p.responses.map((r: any) => r.score);
    const avg = scores.length ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;
    const comments = p.responses.length >= 3
      ? p.responses.filter((r: any) => r.comment).map((r: any) => ({ text: r.comment, createdAt: r.createdAt }))
      : [];
    return {
      id: p.id, startDate: p.startDate, endDate: p.endDate, status: p.status,
      responseCount: p.responses.length, averageScore: Math.round(avg * 10) / 10, comments,
    };
  });
  
  return NextResponse.json({ team, results: results.reverse() });
}
