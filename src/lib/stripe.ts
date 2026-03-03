import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-02-25.clover",
    })
  : null;

export const PLANS = {
  free: { maxMembers: 5, price: 0 },
  pro: { maxMembers: 999, price: 900 }, // $9.00 in cents
};
