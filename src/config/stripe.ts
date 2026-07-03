import { loadStripe } from '@stripe/stripe-js';
import { getStripePublishableKey } from './env';

export const stripePromise = loadStripe(getStripePublishableKey());
