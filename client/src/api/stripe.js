import { loadStripe } from '@stripe/stripe-js';

// .env faylida VITE_STRIPE_PUBLISHABLE_KEY ni o'rnating.
// Kalit bo'sh bo'lsa, to'lov formasi ishlamaydi, lekin ilova qulamaydi.
const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';

export const stripePromise = key ? loadStripe(key) : null;
