// This Function Are For Trimming Length Of String
import React from "react";

export function Trimmer(inputString: string, length: number) {
    if (inputString?.length > length) {
        return inputString?.substring(0, length) + "...";
    } else {
        return inputString;
    }
}

// Simple function to parse mentions and return parts
export function parseMentionsLastMsg(text: string, maxLength: number = 999) {
  if (!text) return [];
  
  const mentionRegex = /\[@([^\|]+)\|([^\]]+)\]/g;
  const parts = [];
  let lastIndex = 0;
  let currentLength = 0;
  
  text.replace(mentionRegex, (match, name, id, offset) => {
    // Add text before mention
    if (offset > lastIndex) {
      const textBefore = text.substring(lastIndex, offset);
      if (currentLength + textBefore.length <= maxLength) {
        parts.push({ type: 'text', content: textBefore });
        currentLength += textBefore.length;
      } else {
        parts.push({ type: 'text', content: textBefore.substring(0, maxLength - currentLength) + '...' });
        return match;
      }
    }
    
    // Add mention
    if (currentLength + name.length + 1 <= maxLength) {
      parts.push({ type: 'mention', name, id });
      currentLength += name.length + 1;
    }
    
    lastIndex = offset + match.length;
    return match;
  });
  
  // Add remaining text
  if (lastIndex < text.length && currentLength < maxLength) {
    const remaining = text.substring(lastIndex);
    if (currentLength + remaining.length <= maxLength) {
      parts.push({ type: 'text', content: remaining });
    } else {
      parts.push({ type: 'text', content: remaining.substring(0, maxLength - currentLength) + '...' });
    }
  }
  
  return parts;
}

// Keep the same export + name to avoid changing call sites.
export function TrimmerWithSpanStrcuture(input: any, maxLen: number): any {
  let remaining = typeof maxLen === "number" && maxLen > 0 ? maxLen : 0;
  let ellipsisAdded = false;

  // Helper to get text length from any node structure
  const getTextLength = (node: any): number => {
    if (typeof node === "string") {
      return node.length;
    }
    if (Array.isArray(node)) {
      return node.reduce((sum, child) => sum + getTextLength(child), 0);
    }
    if (React.isValidElement(node)) {
      return getTextLength((node.props as any)?.children);
    }
    return 0;
  };

  const trimNode = (node: any): any => {
    if (remaining <= 0) {
      return null;
    }

    // Text node - trim if necessary
    if (typeof node === "string") {
      if (node.length <= remaining) {
        remaining -= node.length;
        return node;
      } else {
        const sliced = node.slice(0, Math.max(0, remaining));
        remaining = 0;
        if (!ellipsisAdded) {
          ellipsisAdded = true;
          return sliced + "…";
        }
        return sliced;
      }
    }

    // Numbers/booleans/null - just pass through
    if (typeof node === "number" || typeof node === "boolean" || node == null) {
      return node;
    }

    // Array of nodes
    if (Array.isArray(node)) {
      const out: any[] = [];
      for (const child of node) {
        if (remaining <= 0) break;
        const trimmed = trimNode(child);
        if (trimmed !== null && trimmed !== undefined && trimmed !== false) {
          out.push(trimmed);
        }
      }
      return out.length > 0 ? out : null;
    }

    if (React.isValidElement(node)) {
      const children = (node.props as any)?.children;

      // Empty element - keep as-is if we have budget
      if (children == null || children === "") {
        return node;
      }

      // Check if entire element fits within remaining budget
      const elementTextLength = getTextLength(children);
      
      if (elementTextLength <= remaining) {
        // Entire element fits - include it and reduce remaining
        remaining -= elementTextLength;
        return node;
      } else {
        // Need to trim inside the element
        const trimmedChildren = trimNode(children);

        // If nothing remains after trimming, drop the element
        if (
          trimmedChildren == null ||
          trimmedChildren === "" ||
          (Array.isArray(trimmedChildren) && trimmedChildren.length === 0)
        ) {
          return null;
        }

        // Preserve the element with trimmed children
        return React.cloneElement(node, node.props, trimmedChildren);
      }
    }

    // Anything else (objects, etc.) - return as-is
    return node;
  };

  // Handle array input
  if (Array.isArray(input)) {
    const out: any[] = [];
    for (const item of input) {
      if (remaining <= 0) break;
      const trimmed = trimNode(item);
      if (trimmed !== null && trimmed !== undefined && trimmed !== false) {
        out.push(trimmed);
      }
    }
    return out.length > 0 ? out : input;
  }

  // Single node input
  const result = trimNode(input);
  return result !== null && result !== undefined ? result : input;
}
export function cleanUserMentions(text: any) {
  const mentionPattern = /\[@([^|\]]+)\|([^\]]+)\]/g;

  return text.replace(mentionPattern, (_, name) => `@${name}`);
}
