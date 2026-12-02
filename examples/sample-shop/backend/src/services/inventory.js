import { db } from "../db.js";

// Take items out of stock. All or nothing: if one item is short, nothing changes.
export async function reserveStock(items) {
  try {
    return await db.$transaction(async (tx) => {
      let total = 0;
      for (const item of items) {
        const product = await tx.product.update({
          where: { id: item.id, stock: { gte: item.qty } },
          data: { stock: { decrement: item.qty } },
        });
        total += product.price * item.qty;
      }
      return { ok: true, total };
    });
  } catch {
    const ids = items.map((i) => i.id);
    const short = await db.product.findFirst({ where: { id: { in: ids }, stock: { lt: 1 } } });
    return { ok: false, name: short?.name ?? "An item" };
  }
}

// Put items back, e.g. when the payment fails.
export async function releaseStock(items) {
  for (const item of items) {
    await db.product.update({
      where: { id: item.id },
      data: { stock: { increment: item.qty } },
    });
  }
}
