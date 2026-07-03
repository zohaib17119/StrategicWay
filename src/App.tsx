import { Suspense, lazy, memo } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { useAppReloadDetection } from "./hooks/useAppReloadDetection";
import "./App.css";
import { domainConfig } from "./hooks/useDomainConfig";

// Lazy load the ToastContainer for better initial bundle size
const LazyToastContainer = lazy(() =>
  import("react-toastify").then(module => ({ default: module.ToastContainer }))
);

function App() {
  useAppReloadDetection();
console.log("ServerlessSharedSocialStrategy URL ", import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL);

  return (
    <div className={`App ${domainConfig.isstretegic ? "stretegic-theme" : ""}`}>
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
      <Suspense fallback={null}>
        <LazyToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          limit={3}
        />
      </Suspense>
    </div>
  );
}

export default memo(App);