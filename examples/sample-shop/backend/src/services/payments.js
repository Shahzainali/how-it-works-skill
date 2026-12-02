import Stripe from "stripe";

// The secret key lives only on the server, never in the browser.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function chargeCard(cardToken, amountInCents) {
  try {
    const intent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "usd",
      payment_method: cardToken,
      confirm: true,
      automatic_payment_methods: { enabled: true, allow_redirects: "never" },
    });
    return { ok: intent.status === "succeeded", id: intent.id };
  } catch (err) {
    return { ok: false, reason: err.code };
  }
}
