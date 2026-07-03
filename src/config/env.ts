function requireViteEnv(name: keyof ImportMetaEnv): string {
  const value = import.meta.env[name];
  if (!value) {
    throw new Error(`${name} is not configured`);
  }
  return value;
}

export const getVapiPrivateKey = () => requireViteEnv("VITE_VAPI_PRIVATE_KEY");
export const getLinkPreviewApiKey = () => requireViteEnv("VITE_LINKPREVIEW_API_KEY");
export const getStripePublishableKey = () => requireViteEnv("VITE_STRIPE_PUBLISHABLE_KEY");
