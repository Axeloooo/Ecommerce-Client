import { TicketInterface } from "../vite-env";

// Returns the logged-in user's receipts (the API uses the session's user).
export async function getTickets(): Promise<TicketInterface[]> {
  const res: Response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/carts/profile/receipts`,
    {
      method: "GET",
      credentials: "include",
      mode: "cors",
    }
  );
  return res.json();
}
