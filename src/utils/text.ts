import { domainConfig } from "src/hooks/useDomainConfig";

function simpleHash(str: string): string {
  let hash = 0;
  if (str.length === 0) return hash.toString();

  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char; // Bitwise shift and accumulate
    hash |= 0; // Convert to 32-bit integer
  }

  return Math.abs(hash).toString(36); // Convert to base-36 for shorter string
}

export const capitalizeUppercaseSentence = (sentence: string): string => {

  if (typeof sentence !== 'string' || sentence.trim() === '') {
    return ""
  }

  // Split the sentence into words
  const words = sentence.split(' ');

  // Convert each word to capitalize format
  const capitalizedWords = words.map(word => {
    // Convert the word to lowercase first
    const lowercasedWord = word.toLowerCase();
    // Capitalize the first letter and append the rest of the word
    return lowercasedWord.charAt(0).toUpperCase() + lowercasedWord.slice(1);
  });

  // Join the capitalized words back into a sentence
  return capitalizedWords.join(' ');
}

export const truncateText = (message: string, maxTextLength?: number | null) => {
  if (!message) return ''
  const textLength = maxTextLength || 20
  if (message.length <= textLength) {
    return message;
  } else {
    return message.slice(0, textLength) + "...";
  }
};
export const truncateTextNoDots = (message: string, maxTextLength?: number | null) => {
  const textLength = maxTextLength || 20
  if (message.length <= textLength) {
    return message;
  } else {
    return message.slice(0, textLength) + "";
  }
};


export function getUniqueString(userId1: string, userId2: string): string {
  // Sort the user IDs to ensure the same order
  const sortedIds = [userId1, userId2].sort();

  // Concatenate them with a separator
  const concatenatedIds = sortedIds.join('-');

  // Return a simple hash of the concatenated string
  return simpleHash(concatenatedIds);
}


/**
 * Converts an underscore-separated string into a human-readable format.
 * Preserves acronyms (fully uppercase words) and capitalizes other words.
 * 
 * Example:
 * "Become_CEO_Of_My_Company_Task" 
 * -> "Become CEO Of My Company Task"
 *
 * @param str - The underscore-separated string to transform.
 * @returns A more human-friendly string.
 */
export function formatTaskNameByUnderscore(str: string): string {
  if (!str) return "";

  // If there's no underscore, return it unchanged
  if (!str.includes("_")) {
    return str;
  }

  const words = str.split("_");
  const transformedWords = words.map((word) => {
    if (word === word.toUpperCase()) {
      return word;
    }
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  return transformedWords.join(" ");
}

export const formatFileNameWithLocalTime = (fileName: string, createdAt: string): string => {
  const nameWithoutTimestamp = fileName.replace(/-\d+$/, '');
  const date = new Date(createdAt);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // Format date as "MM-DD-YYYY HH:MM"
  const formattedDate = `${month}-${day}-${year} ${hours}:${minutes}`;

  // Replace {UTC} with the converted local time
  const finalName = nameWithoutTimestamp.replace("{UTC}", formattedDate);

  return finalName.trim();
};

export const cleanTranscript = (text) => {
  let cleaned = text
    .replace(/\s+([.,!?;:])/g, '$1')
    // Remove spaces after opening quotes or parens
    .replace(/([(\["])\s+/g, '$1')
    // Remove spaces before closing quotes or parens
    .replace(/\s+([)\]"])/g, '$1')
    // Normalize Brand Name
    .replace(/\bCulture\s+fy\b/gi, domainConfig.brandName)
    // Fix extra spaces around quoted words
    .replace(/"\s*(.*?)\s*"/g, '"$1"')
    // Fix " input ted " etc.
    .replace(/\binput\s+ted\b/gi, 'inputted')
    // Convert ### headers to actual line breaks
    .replace(/###\s*/g, '\n\n### ')
    // Ensure line breaks after colons for new sections
    .replace(/:\s*(?=[A-Z])/g, ':\n\n')
    // Add line breaks before new steps starting with a capitalized phrase
    .replace(/(\n|^)([A-Z][^:\n]{5,30}):/g, '\n\n### $2\n')
    // Clean up multiple line breaks
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Convert numbered steps into Markdown list
  cleaned = cleaned.replace(/(\d+)\s*\.\s*\*\*(.*?)\*\*/g, '\n\n$1. **$2**');

  // Convert dash lines into list bullets
  cleaned = cleaned.replace(/-\s+/g, '- ');

  return cleaned;
}

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// utils/formatFolderTitle.ts
/**
 * Format folder title by injecting full date + time before the (ID: …) block.
 * Example:
 *   "Mikayla Reyes (ID: abc123)" + createdAt
 * → "Mikayla Reyes - September 15, 2025 at 8:39 PM (ID: abc123)"
 */
export function formatFolderTitle(
  baseName: string,
  folderDate: string | Date
): string {
  if (!baseName || typeof baseName !== "string") return baseName;

  const date = folderDate instanceof Date ? folderDate : new Date(folderDate);
  if (isNaN(date.getTime())) return baseName;

  const datePart = date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Localized time: "8:39 PM"
  let timePart = date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  timePart = timePart.replace(/\b(am|pm)\b/i, (m) => m.toUpperCase());

  const stamp = `${datePart} at ${timePart}`;

  // Detect "(ID: …)" at end and inject before it
  const idBlockRe = /\(ID:\s*[^)]+\)\s*$/;
  if (idBlockRe.test(baseName)) {
    const idPart = baseName.match(idBlockRe)![0];
    const namePart = baseName.slice(0, baseName.length - idPart.length).trim();
    return `${namePart} - ${stamp} ${idPart}`.replace(/\s{2,}/g, " ");
  }

  // Otherwise just append
  return `${baseName} - ${stamp}`;
}
