declare global {
  interface Window {
    grecaptcha?: {
      enterprise?: {
        ready: (cb: () => void) => void;
        render: (el: HTMLElement, options: Record<string, any>) => number;
        execute: (id?: number | string, options?: Record<string, any>) => Promise<string | null | undefined>;
        getResponse: (id?: number | string) => string;
        reset: (id?: number | string) => void;
      };
    };
    __RECAPTCHA_SITE_KEY?: string;
    VITE_RECAPTCHA_SITE_KEY?: string;
  }
}

let loadPromise: Promise<void> | null = null;
let widgetId: number | null = null;
let containerEl: HTMLElement | null = null;

const getSiteKey = () => {
  const envKey = import.meta.env?.VITE_RECAPTCHA_SITE_KEY as string | undefined;
  const runtimeKey = window.__RECAPTCHA_SITE_KEY || window.VITE_RECAPTCHA_SITE_KEY || "";
  return envKey || runtimeKey || "";
};

const waitForReady = (timeoutMs = 8000) =>
  new Promise<void>((resolve, reject) => {
    const failTimer = setTimeout(() => reject(new Error("reCAPTCHA timed out")), timeoutMs);
    const check = () => {
      if (window.grecaptcha?.enterprise?.ready && window.grecaptcha?.enterprise?.render) {
        window.grecaptcha.enterprise.ready(() => {
          clearTimeout(failTimer);
          resolve();
        });
        return true;
      }
      return false;
    };

    if (check()) return;

    const interval = setInterval(() => {
      if (check()) {
        clearInterval(interval);
      }
    }, 50);
  });

const appendScript = () =>
  new Promise<void>((resolve, reject) => {
    if (window.grecaptcha?.enterprise?.ready && window.grecaptcha?.enterprise?.render) {
      window.grecaptcha.enterprise.ready(() => resolve());
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-recaptcha="1"]');

    if (existing) {
      if (existing.dataset.loaded === "1") {
        waitForReady().then(resolve).catch(reject);
        return;
      }
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("reCAPTCHA failed to load")));
      return;
    }

    const script = document.createElement("script");
    // Enterprise loader
    script.src = "https://www.google.com/recaptcha/enterprise.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.dataset.recaptcha = "1";
    script.onload = () => {
      script.dataset.loaded = "1";
      resolve();
    };
    script.onerror = () => reject(new Error("reCAPTCHA failed to load"));
    document.head.appendChild(script);
  });

const loadRecaptcha = async () => {
  if (!loadPromise) {
    loadPromise = appendScript()
      .then(() => waitForReady())
      .catch((err) => {
        loadPromise = null;
        throw err;
      });
  }

  return loadPromise;
};

const ensureWidget = (siteKey: string) => {
  if (!containerEl) {
    containerEl = document.createElement("div");
    containerEl.id = "g-recaptcha-invisible-container";
    // keep the node in the DOM but visually hidden
    containerEl.style.position = "fixed";
    containerEl.style.left = "-9999px";
    containerEl.style.top = "0";
    document.body.appendChild(containerEl);
  }

  if (widgetId !== null) return widgetId;

  widgetId = window.grecaptcha!.enterprise!.render(containerEl, {
    sitekey: siteKey,
    size: "invisible",
    badge: "bottomright",
  });

  return widgetId;
};

export const ensureRecaptchaBadge = async () => {
  const siteKey = getSiteKey();

  if (siteKey) {
    window.__RECAPTCHA_SITE_KEY = siteKey;
  }

  if (!siteKey) {
    throw new Error("VITE_RECAPTCHA_SITE_KEY is not configured");
  }

  await loadRecaptcha();

  if (!window.grecaptcha?.enterprise?.render) {
    throw new Error("reCAPTCHA is not ready");
  }

  ensureWidget(siteKey);
};

export const cleanupRecaptchaBadge = () => {
  document.querySelectorAll(".grecaptcha-badge").forEach((el) => el.remove());

  if (containerEl?.parentNode) {
    containerEl.parentNode.removeChild(containerEl);
  }
  containerEl = null;
  widgetId = null;

  const script = document.querySelector<HTMLScriptElement>('script[data-recaptcha="1"]');
  if (script?.parentNode) {
    script.parentNode.removeChild(script);
  }

  loadPromise = null;
};

// v2 invisible token fetcher. Action is ignored but kept for API compatibility.
export const executeRecaptcha = async (action: string) => {
  const siteKey = getSiteKey();

  if (siteKey) {
    window.__RECAPTCHA_SITE_KEY = siteKey;
  }

  if (!siteKey) {
    throw new Error("VITE_RECAPTCHA_SITE_KEY is not configured");
  }

  await loadRecaptcha();

  if (!window.grecaptcha?.enterprise?.execute || !window.grecaptcha?.enterprise?.render) {
    throw new Error("reCAPTCHA is not ready");
  }

  const id = ensureWidget(siteKey);

  return new Promise<string>((resolve, reject) => {
    window.grecaptcha!.enterprise!
      .execute(id, action ? { action } : undefined)
      .then((tokenFromExec) => {
        const token = tokenFromExec || window.grecaptcha!.enterprise!.getResponse(id);
        window.grecaptcha!.enterprise!.reset(id);
        if (token) {
          resolve(token);
        } else {
          reject(new Error("Failed to get reCAPTCHA token"));
        }
      })
      .catch((err) => {
        reject(err instanceof Error ? err : new Error(String(err)));
      });
  });
};
