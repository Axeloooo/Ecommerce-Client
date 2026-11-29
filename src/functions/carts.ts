import { CartInterface, TicketInterface } from "../vite-env";

export async function deleteProductFromCart(cid: string, pid: string) {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/carts/${cid}/product/${pid}`,
    {
      method: "DELETE",
      credentials: "include",
      mode: "cors",
    }
  );
  return res.json();
}

export async function getCartById(cid: string): Promise<CartInterface> {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/carts/${cid}`,
    {
      method: "GET",
      credentials: "include",
      mode: "cors",
    }
  );
  return res.json();
}

export async function postProductInCart(
  cid: string,
  pid: string
): Promise<Response> {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/carts/${cid}/product/${pid}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      mode: "cors",
    }
  );
  return res.json();
}

// The API verifies the PaymentIntent with Stripe before creating the ticket.
export async function postPurchase(
  cid: string,
  paymentIntentId: string
): Promise<TicketInterface> {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/carts/${cid}/purchase`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ paymentIntentId }),
      credentials: "include",
      mode: "cors",
    }
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      typeof data === "string" ? data : "Error completing the purchase."
    );
  }
  return data;
}
