import { IRegisterDeviceForNotification } from "src/types/notification";

export const getDeviceInfo = (): IRegisterDeviceForNotification["device"] => {
  const userAgent = navigator.userAgent;
  let platform: IRegisterDeviceForNotification["device"]["platform"] = "WEB";
  const appVersion = "1.0.5"; // or import from package.json if you want dynamic version

  if (/Android/i.test(userAgent)) {
    platform = "ANDRIOD";
  } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
    platform = "IOS";
  }

  // Extract browser and version
  let browser = "Unknown";
  let browserVersion = "Unknown";

  if (userAgent.includes("Chrome") && !userAgent.includes("Edg")) {
    browser = "Chrome";
    browserVersion = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || "Unknown";
  } else if (userAgent.includes("Firefox")) {
    browser = "Firefox";
    browserVersion = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || "Unknown";
  } else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
    browser = "Safari";
    browserVersion = userAgent.match(/Version\/([0-9.]+)/)?.[1] || "Unknown";
  } else if (userAgent.includes("Edg")) {
    browser = "Edge";
    browserVersion = userAgent.match(/Edg\/([0-9.]+)/)?.[1] || "Unknown";
  }

  // OS Detection
  let os = "Unknown";
  if (userAgent.includes("Win")) os = "Windows";
  else if (userAgent.includes("Mac")) os = "macOS";
  else if (userAgent.includes("Linux")) os = "Linux";
  else if (/Android/i.test(userAgent)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(userAgent)) os = "iOS";

  // Locale
  const locale = navigator.language || "en-US";

  return {
    platform,
    browser,
    browserVersion,
    os,
    appVersion,
    locale,
  };
};
