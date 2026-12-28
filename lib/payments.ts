// The payment of an invoice with Stripe.
import Stripe from "stripe";

// With no key, the app runs and takes no payment.
const key = process.env.STRIPE_SECRET_KEY;
export const paymentsAreOn = Boolean(key);
const stripe = new Stripe(key || "off");

export async function paymentPage(invoice: number, cents: number) {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    client_reference_id: String(invoice),
    success_url: `${process.env.APP_URL ?? "http://localhost:3000"}/invoices/${invoice}`,
    line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: cents, product_data: { name: "Repair" } } }],
  });
  return session.url ?? "/";
}

export function paidInvoice(body: string, signature: string) {
  // With no secret, each person could write such a message.
  if (!process.env.STRIPE_WEBHOOK_SECRET) throw new Error("STRIPE_WEBHOOK_SECRET is not set");
  const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  return event.type === "checkout.session.completed" ? Number(event.data.object.client_reference_id) : null;
}
