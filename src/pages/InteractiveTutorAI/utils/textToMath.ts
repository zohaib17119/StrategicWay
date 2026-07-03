/**
 * Utility function to convert text to mathematical notation
 * 
 * NOTE: This is a FALLBACK function while AI learns to generate question_display field.
 * Eventually AI will provide both versions:
 * - question: For speech (words like "x plus 3 equals 10")
 * - question_display: For visual display (symbols like "x + 3 = 10")
 * 
 * Until AI consistently provides question_display, this function handles conversion.
 * 
 * Examples:
 * - "x plus 3 equals 10" → "x + 3 = 10"
 * - "Subtract 3 from both sides" → "Subtract 3 from both sides"
 * - "x squared minus 5" → "x² − 5"
 */

/**
 * Converts text to mathematical notation
 * @param text - The text to convert
 * @returns Text with mathematical symbols
 */
export const convertTextToMath = (text: string): string => {
  if (!text) return text;

  let result = text;
  
  // Convert math operation words to symbols
  // Order matters - do longer phrases first to avoid partial replacements
  
  result = result.replace(/\bis equal to\b/gi, '=');
  result = result.replace(/\bequal to\b/gi, '=');
  result = result.replace(/\bequals\b/gi, '=');
  
  result = result.replace(/\bmultiplied by\b/gi, '×');
  result = result.replace(/\btimes\b/gi, '×');
  
  result = result.replace(/\bdivided by\b/gi, '÷');
  
  // Addition
  result = result.replace(/\bplus\b/gi, '+');
  
  // Subtraction
  result = result.replace(/\bminus\b/gi, '−');
  
  // Exponents - "squared" and "cubed"
  result = result.replace(/\bsquared\b/gi, '²');
  result = result.replace(/\bcubed\b/gi, '³');
  
  // Square root
  result = result.replace(/\bsquare root of\b/gi, '√');
  result = result.replace(/\bsqrt of\b/gi, '√');
  result = result.replace(/\bsqrt\b/gi, '√');
  
  result = result.replace(/([a-z])\s*\^\s*(\d)/gi, (match, letter, num) => {
    const superscripts: { [key: string]: string } = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
      '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
    };
    return letter + (superscripts[num] || `^${num}`);
  });
  
  // Clean up spacing around operators for better readability
  // result = result.replace(/\s*=\s*/g, ' = ');
  // result = result.replace(/\s*\+\s*/g, ' + ');
  // result = result.replace(/\s*−\s*/g, ' − ');
  // result = result.replace(/\s*×\s*/g, ' × ');
  // result = result.replace(/\s*÷\s*/g, ' ÷ ');
  result = result.replace(/\s{0,3}=\s{0,3}/g, ' = ');
  result = result.replace(/\s{0,3}\+\s{0,3}/g, ' + ');
  result = result.replace(/\s{0,3}−\s{0,3}/g, ' − ');
  result = result.replace(/\s{0,3}×\s{0,3}/g, ' × ');
  result = result.replace(/\s{0,3}÷\s{0,3}/g, ' ÷ ');
  
  // Clean up multiple spaces
  return result.replace(/\s+/g, ' ').trim();
};

/**
 * Converts text to LaTeX format for rendering with KaTeX
 * @param text - The text to convert
 * @returns LaTeX formatted string
 */
export const convertTextToLatex = (text: string): string => {
  if (!text) return text;

  let latex = text;

  // First convert to math notation
  latex = convertTextToMath(latex);

  // Wrap mathematical expressions in LaTeX delimiters
  const mathPattern = /(\d+|[a-z])\s*([×÷+\-−=><≥≤])\s*(\d+|[a-z])/gi;
  
  latex = latex.replace(mathPattern, (match, left, op, right) => {
    // Convert operator symbols to LaTeX
    const opMap: { [key: string]: string } = {
      '×': '\\times',
      '÷': '\\div',
      '+': '+',
      '−': '-',
      '-': '-',
      '=': '=',
      '>': '>',
      '<': '<',
      '≥': '\\geq',
      '≤': '\\leq'
    };
    
    const latexOp = opMap[op] || op;
    return `$${left} ${latexOp} ${right}$`;
  });

  // Handle exponents
  latex = latex.replace(/([a-z])([⁰¹²³⁴⁵⁶⁷⁸⁹])/gi, (match, base, exp) => {
    const expMap: { [key: string]: string } = {
      '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
      '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9'
    };
    return `$${base}^{${expMap[exp] || exp}}$`;
  });

  return latex;
};

