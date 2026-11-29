import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "./PaymentForm";
import { useEffect, useState } from "react";
import { postPaymentIntent } from "../functions/stripe";
import Loader from "./Loader";
import { PaymentIntentInterface } from "../vite-env";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_API_KEY);

function Stripe(): JSX.Element {
  const [clientSecret, setClientSecret] = useState("" as string);
  const [amount, setAmount] = useState(0 as number);
  const [loading, setLoading] = useState(true as boolean);
  const [error, setError] = useState("" as string);

  const paymentIntent = async (): Promise<void> => {
    try {
      // The amount is computed by the API from the cart in the database.
      const res: PaymentIntentInterface = await postPaymentIntent();
      setClientSecret(res.client_secret);
      setAmount(res.amount);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating payment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    paymentIntent();
  }, []);

  return (
    <main className="flex flex-col justify-around items-center gap-10x p-5">
      <div className="flex justify-center items-center w-full text-indigo-500 text-xl font-bold shadow-xl rounded-xl bg-white p-5">
        <h1>
          Payment{amount > 0 ? ` - $${amount.toFixed(2)} CAD` : ""}
        </h1>
      </div>
      {loading ? (
        <div className="w-full h-96 flex justify-center items-center">
          <Loader key="loader" />
        </div>
      ) : error ? (
        <div className="text-red-500 w-full flex justify-center items-center h-96">
          Error: {error}
        </div>
      ) : (
        <Elements
          stripe={stripePromise}
          options={{ clientSecret: clientSecret }}
        >
          <PaymentForm></PaymentForm>
        </Elements>
      )}
    </main>
  );
}

export default Stripe;
