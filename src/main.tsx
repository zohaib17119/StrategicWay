import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { store } from "./store";
import { HMSRoomProvider } from "@100mslive/react-sdk";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "src/config/stripe";
import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { RootErrorBoundary } from "./components/RootErrorBoundary";
import { AppInsightsContext } from "@microsoft/applicationinsights-react-js";
import { appInsights, reactPlugin, logUiEvent } from "./telemetry";
import { AuthProvider } from "./context/AuthContext";
import CacheBuster from "./components/CacheBuster";

// ============================================
// ROOT ELEMENT
// ============================================
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

// ============================================
// RENDER APPLICATION
// ============================================
const root = ReactDOM.createRoot(rootElement);

// Hide initial loader when React loads
document.body.classList.add('app-loaded');

root.render(
  <CacheBuster>
    <RootErrorBoundary>
      <AuthProvider>
        <Elements stripe={stripePromise}>
          <Provider store={store}>
            <HMSRoomProvider>
              <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID}>
                <App />
              </GoogleOAuthProvider>
            </HMSRoomProvider>
          </Provider>
        </Elements>
      </AuthProvider>
    </RootErrorBoundary>
  </CacheBuster>
);
