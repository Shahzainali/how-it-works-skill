import { Router } from "express";
import { requireUser } from "../middleware/auth.js";
import { reserveStock, releaseStock } from "../services/inventory.js";
import { chargeCard } from "../services/payments.js";
import { db } from "../db.js";

export const ordersRouter = Router();

ordersRouter.post("/", requireUser, async (req, res) => {
  const { items, cardToken } = req.body;

  // 1. Hold the stock so nobody else can buy the last one
  const reserved = await reserveStock(items);
  if (!reserved.ok) {
    return res.status(409).json({ error: `${reserved.name} just sold out` });
  }

  // 2. Take the payment
  const payment = await chargeCard(cardToken, reserved.total);
  if (!payment.ok) {
    await releaseStock(items);
    return res.status(402).json({ error: "Your card was declined" });
  }

  // 3. Save the order
  const order = await db.order.create({
    data: {
      userId: req.user.id,
      total: reserved.total,
      paymentId: payment.id,
      items: { create: items.map((i) => ({ productId: i.id, qty: i.qty })) },
    },
  });

  res.status(201).json({ id: order.id });
});
