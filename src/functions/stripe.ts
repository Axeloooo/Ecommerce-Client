import { PaymentIntentInterface } from "../vite-env";

// The API computes the amount from the logged-in user's cart; the client
// never sends a total.
export async function postPaymentIntent(): Promise<PaymentIntentInterface> {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/payments/payment-intents`,
    {
      method: "POST",
      credentials: "include",
      mode: "cors",
    }
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      typeof data === "string" ? data : "Error creating payment."
    );
  }
  return data;
}
