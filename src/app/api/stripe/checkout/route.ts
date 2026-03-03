export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { teamId } = await req.json();
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  const team = await prisma.team.findFirst({ where: { id: teamId, ownerId: user.id } });
  if (!team) return NextResponse.json({ error: "Team not found" }, { status: 404 });
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: session.user.email,
    metadata: { teamId },
    line_items: [{
      price_data: {
        currency: "usd",
        product_data: { name: "CrewPulse Pro", description: "Unlimited team members, weekly digests" },
        unit_amount: 900,
        recurring: { interval: "month" },
      },
      quantity: 1,
    }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/${teamId}?upgraded=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/${teamId}`,
  });
  return NextResponse.json({ url: checkoutSession.url });
}
