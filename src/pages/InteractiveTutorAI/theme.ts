export const TUTOR_AI_THEME = {
  palette: {
    primary: "#f2bd2c",        // Golden Yellow
    secondary: "#7b0707",        // Dark Red
    darkPrimary: "#ce9c06",      // Darker Golden Yellow
    darkSecondary: "#8C1E1F",   // Darker Red
  },
};

const clamp = (value: number, min: number, max: number) => {
  if (Number.isNaN(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
};

const toRgbChannels = (hex: string): [number, number, number] | null => {
  const normalized = hex.trim().replace(/^#/, "");
  if (normalized.length !== 6) return null;

  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  if ([red, green, blue].some((channel) => Number.isNaN(channel))) {
    return null;
  }

  return [red, green, blue];
};

export const withOpacity = (hex: string, alpha: number): string => {
  const channels = toRgbChannels(hex);
  if (!channels) {
    return hex;
  }

  const normalizedAlpha = Math.round(clamp(alpha, 0, 1) * 100) / 100;
  const [red, green, blue] = channels;
  return `rgba(${red}, ${green}, ${blue}, ${normalizedAlpha})`;
};

export const mixWithWhite = (hex: string, ratio: number): string => {
  const channels = toRgbChannels(hex);
  if (!channels) {
    return hex;
  }

  const weight = clamp(ratio, 0, 1);
  const [red, green, blue] = channels;
  const applyMix = (channel: number) => Math.round(channel + (255 - channel) * weight);
  return `rgb(${applyMix(red)}, ${applyMix(green)}, ${applyMix(blue)})`;
};



