import { useState } from "react";
import { useCart } from "../state/cart";
import { placeOrder } from "../api/orders";
import CartSummary from "../components/CartSummary";
import CardForm from "../components/CardForm";

export default function Checkout() {
  const { items, clear } = useCart();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  async function handlePay(cardToken) {
    if (items.length === 0) return;
    setStatus("paying");
    setError(null);
    try {
      const order = await placeOrder({ items, cardToken });
      clear();
      window.location.assign(`/orders/${order.id}`);
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  return (
    <main>
      <h1>Checkout</h1>
      <CartSummary items={items} total={total} />
      <CardForm disabled={status === "paying"} onToken={handlePay} />
      {error && <p role="alert">{error}</p>}
    </main>
  );
}
