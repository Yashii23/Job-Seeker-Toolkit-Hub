/**
 * Text processing utilities for resume analysis.
 *
 * Handles normalization, keyword matching (including multi-word phrases
 * and synonym expansion), and basic text statistics.
 */

/**
 * Normalize text for keyword comparison:
 *   1. Convert to lowercase
 *   2. Replace newlines/tabs with spaces
 *   3. Remove punctuation (keeping alphanumeric, spaces, dots, slashes, hyphens)
 *   4. Collapse multiple spaces into one
 *   5. Trim leading/trailing whitespace
 *
 * @param {string} text - Raw resume text
 * @returns {string} Cleaned, lowercase text
 */
function normalizeText(text) {
  if (!text || typeof text !== "string") return "";

  return text
    .toLowerCase()
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^a-z0-9\s.-/+#]/g, " ") // keep chars common in tech terms
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Count the words in raw (un-normalized) text.
 *
 * @param {string} text
 * @returns {number}
 */
function countWords(text) {
  if (!text || typeof text !== "string") return 0;
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length;
}

/**
 * Count characters (excluding leading/trailing whitespace).
 *
 * @param {string} text
 * @returns {number}
 */
function countCharacters(text) {
  if (!text || typeof text !== "string") return 0;
  return text.trim().length;
}

/**
 * Check whether `normalizedResume` contains a given keyword or any of its synonyms.
 *
 * For multi-word phrases (e.g. "REST API", "Spring Boot") we search for the
 * exact substring.  For single-word keywords we use a word-boundary regex so
 * "css" doesn't accidentally match inside "accessing".
 *
 * @param {string} normalizedResume - The normalized resume text
 * @param {string} keyword          - Canonical keyword (original casing)
 * @param {Object} synonymMap       - { lowercaseKeyword: [synonym1, …] }
 * @returns {boolean}
 */
function keywordExists(normalizedResume, keyword, synonymMap = {}) {
  const lowerKeyword = keyword.toLowerCase();

  // Build list of terms to search: the keyword itself + its synonyms
  const terms = [lowerKeyword, ...(synonymMap[lowerKeyword] || [])];

  for (const term of terms) {
    if (isTermPresent(normalizedResume, term)) {
      return true;
    }
  }

  return false;
}

/**
 * Check if a single term (already lowercase) exists in the normalized text.
 * Uses word-boundary matching for single-word terms and substring search
 * for multi-word phrases.
 *
 * @param {string} text - Normalized resume text
 * @param {string} term - Lowercase term to search for
 * @returns {boolean}
 */
function isTermPresent(text, term) {
  // Multi-word phrase → simple substring check is fine
  if (term.includes(" ")) {
    return text.includes(term);
  }

  // Single word → use word-boundary regex to avoid partial matches
  // Escape special regex characters that may appear in tech terms (e.g. c++, c#, .net)
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(?:^|[\\s./\\-,()])${escaped}(?:[\\s./\\-,()]|$)`);
  return regex.test(text);
}

/**
 * Detect duplicate skills in the resume text.
 *
 * Returns keywords that appear more than once (exact canonical form).
 * Useful as an optional enhancement.
 *
 * @param {string} normalizedResume
 * @param {string[]} keywords
 * @returns {string[]} Keywords found multiple times
 */
function detectDuplicates(normalizedResume, keywords) {
  const duplicates = [];

  for (const keyword of keywords) {
    const term = keyword.toLowerCase();
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    let pattern;
    if (term.includes(" ")) {
      pattern = new RegExp(escaped, "g");
    } else {
      pattern = new RegExp(
        `(?:^|[\\s./\\-,()])${escaped}(?:[\\s./\\-,()]|$)`,
        "g"
      );
    }

    const matches = normalizedResume.match(pattern);
    if (matches && matches.length > 1) {
      duplicates.push(keyword);
    }
  }

  return duplicates;
}

/**
 * Count how many times a keyword (or any of its synonyms) appears in the text.
 *
 * Uses the same matching logic as keywordExists:
 *   - Word-boundary regex for single-word terms
 *   - Substring search for multi-word phrases
 *
 * @param {string} normalizedText - Already-normalized resume text
 * @param {string} keyword        - Canonical keyword (original casing)
 * @param {Object} synonymMap     - { lowercaseKeyword: [synonym1, …] }
 * @returns {number} Total occurrence count across keyword + synonyms
 */
function countKeywordFrequency(normalizedText, keyword, synonymMap = {}) {
  if (!normalizedText || typeof normalizedText !== "string") return 0;

  const lowerKeyword = keyword.toLowerCase();
  const terms = [lowerKeyword, ...(synonymMap[lowerKeyword] || [])];
  let total = 0;

  for (const term of terms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let pattern;

    if (term.includes(" ")) {
      // Multi-word phrase → count all substring matches
      pattern = new RegExp(escaped, "g");
    } else {
      // Single word → word-boundary matching
      pattern = new RegExp(
        `(?:^|[\\s./\\-,()])${escaped}(?:[\\s./\\-,()]|$)`,
        "g"
      );
    }

    const matches = normalizedText.match(pattern);
    if (matches) {
      total += matches.length;
    }
  }

  return total;
}

/**
 * Detect common resume sections from raw (un-normalized) text.
 *
 * Section headers are identified via regex and can appear as uppercase,
 * title case, with trailing colons/dashes, or on their own line.
 *
 * @param {string} rawText - The original resume text
 * @returns {{ sections: Object<string, string>, detected: string[], missing: string[] }}
 */
function detectResumeSections(rawText) {
  if (!rawText || typeof rawText !== "string") {
    return { sections: {}, detected: [], missing: [] };
  }

  // Map of canonical section name → regex alternatives
  const sectionDefs = {
    "Contact Information": /contact\s*(?:information|info)?/i,
    "Professional Summary":
      /(?:professional\s+)?summary|objective|about(?:\s+me)?/i,
    Skills: /(?:technical\s+)?skills|core\s+competenc(?:ies|y)/i,
    Education: /education|academic/i,
    Projects: /(?:personal\s+)?projects/i,
    Experience:
      /(?:work|professional|employment)\s+(?:experience|history)|experience/i,
    Certifications: /certifications?|certificates?/i,
    Achievements: /achievements?|awards?|accomplishments?/i,
    Languages: /languages/i,
    Interests: /interests|hobbies/i,
  };

  // Build a combined pattern to split on any section header.
  // A header is on its own line, optionally followed by : or -.
  const headerNames = Object.values(sectionDefs)
    .map((r) => r.source)
    .join("|");
  const headerRegex = new RegExp(
    `^[\\t ]*(?:${headerNames})[\\t ]*[:\\-]?(?=[\\s]|$)`,
    "gim"
  );

  // Find all header positions
  const headers = [];
  let match;
  while ((match = headerRegex.exec(rawText)) !== null) {
    headers.push({ index: match.index, length: match[0].length, text: match[0] });
  }

  const sections = {};
  const detected = [];

  // Extract text between consecutive headers
  for (let i = 0; i < headers.length; i++) {
    const headerText = headers[i].text.replace(/[:\-\t ]+$/g, "").trim();
    const contentStart = headers[i].index + headers[i].length;
    const contentEnd = i + 1 < headers.length ? headers[i + 1].index : rawText.length;
    const sectionContent = rawText.slice(contentStart, contentEnd).trim();

    // Map the found header to a canonical section name
    for (const [canonicalName, pattern] of Object.entries(sectionDefs)) {
      if (pattern.test(headerText)) {
        sections[canonicalName] = sectionContent;
        if (!detected.includes(canonicalName)) {
          detected.push(canonicalName);
        }
        break;
      }
    }
  }

  const allSections = Object.keys(sectionDefs);
  const missing = allSections.filter((name) => !detected.includes(name));

  return { sections, detected, missing };
}

/**
 * Scan normalized text for predefined soft skills.
 *
 * @param {string} normalizedText - Already-normalized resume text
 * @returns {{ found: string[], missing: string[] }}
 */
function detectSoftSkills(normalizedText) {
  const softSkills = [
    "Communication",
    "Leadership",
    "Problem Solving",
    "Critical Thinking",
    "Collaboration",
    "Teamwork",
    "Time Management",
    "Adaptability",
    "Agile",
    "Scrum",
    "Project Management",
    "Mentoring",
    "Public Speaking",
    "Conflict Resolution",
    "Creativity",
    "Attention to Detail",
    "Work Ethic",
    "Self-Motivated",
    "Analytical Thinking",
    "Decision Making",
  ];

  if (!normalizedText || typeof normalizedText !== "string") {
    return { found: [], missing: [...softSkills] };
  }

  const found = [];
  const missing = [];

  for (const skill of softSkills) {
    if (isTermPresent(normalizedText, skill.toLowerCase())) {
      found.push(skill);
    } else {
      missing.push(skill);
    }
  }

  return { found, missing };
}

/**
 * Extract contact information from raw resume text using regex patterns.
 *
 * @param {string} rawText - The original resume text
 * @returns {{ email: string|null, phone: string|null, linkedin: string|null, github: string|null, portfolio: string|null }}
 */
function detectContactInfo(rawText) {
  if (!rawText || typeof rawText !== "string") {
    return { email: null, phone: null, linkedin: null, github: null, portfolio: null };
  }

  // Email: standard format
  const emailMatch = rawText.match(
    /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/
  );

  // Phone: supports formats like (123) 456-7890, 123-456-7890, +1-123-456-7890, etc.
  const phoneMatch = rawText.match(
    /(?:\+?\d{1,3}[\s.-]?)?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}/
  );

  // LinkedIn URL
  const linkedinMatch = rawText.match(
    /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_\-]+\/?/i
  );

  // GitHub URL
  const githubMatch = rawText.match(
    /(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_\-]+\/?/i
  );

  // Portfolio: any other HTTP(S) URL that is not LinkedIn or GitHub
  const urlRegex = /https?:\/\/[^\s,<>"{}|\\^`[\]]+/gi;
  let portfolioUrl = null;
  let urlMatch;
  while ((urlMatch = urlRegex.exec(rawText)) !== null) {
    const url = urlMatch[0];
    if (!/linkedin\.com/i.test(url) && !/github\.com/i.test(url)) {
      portfolioUrl = url;
      break;
    }
  }

  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    portfolio: portfolioUrl,
  };
}

/**
 * Analyze resume formatting and provide warnings, tips, and boolean checks.
 *
 * @param {string} rawText - The original resume text
 * @returns {{ warnings: string[], tips: string[], checks: Object<string, boolean> }}
 */
function analyzeFormatting(rawText) {
  const warnings = [];
  const tips = [];
  const checks = {};

  if (!rawText || typeof rawText !== "string") {
    warnings.push("No text provided for analysis.");
    return { warnings, tips, checks };
  }

  // --- Word count ---
  const wordCount = countWords(rawText);
  checks.wordCountInRange = wordCount >= 200 && wordCount <= 1000;
  if (wordCount < 200) {
    warnings.push(
      `Resume seems too short (${wordCount} words). Aim for at least 200 words.`
    );
    tips.push(
      "Add more detail to your experience and skills sections to strengthen your resume."
    );
  } else if (wordCount > 1000) {
    warnings.push(
      `Resume is quite long (${wordCount} words). Consider trimming to under 1000 words.`
    );
    tips.push(
      "Focus on the most relevant experience and keep descriptions concise."
    );
  }

  // --- Bullet points ---
  const hasBullets = /(?:^[\t ]*[•\-*][\t ]+|^\s*\d+[.)]\s+)/m.test(rawText);
  checks.hasBulletPoints = hasBullets;
  if (!hasBullets) {
    tips.push(
      "Consider using bullet points (•, -, *) to make your resume easier to scan."
    );
  }

  // --- Section headings ---
  const sectionResult = detectResumeSections(rawText);
  checks.hasSectionHeadings = sectionResult.detected.length > 0;
  if (!checks.hasSectionHeadings) {
    warnings.push("No standard section headings detected.");
    tips.push(
      "Use clear section headings like Experience, Education, Skills, etc."
    );
  }

  // --- Contact info checks ---
  const contactInfo = detectContactInfo(rawText);

  checks.hasEmail = contactInfo.email !== null;
  if (!checks.hasEmail) {
    warnings.push("No email address detected in the resume.");
  }

  checks.hasPhone = contactInfo.phone !== null;
  if (!checks.hasPhone) {
    warnings.push("No phone number detected in the resume.");
  }

  checks.hasLinkedIn = contactInfo.linkedin !== null;
  if (!checks.hasLinkedIn) {
    tips.push("Consider adding your LinkedIn profile URL.");
  }

  checks.hasGitHub = contactInfo.github !== null;
  if (!checks.hasGitHub) {
    tips.push(
      "Consider adding your GitHub profile URL to showcase your projects."
    );
  }

  return { warnings, tips, checks };
}

/**
 * Find which resume sections contain a given keyword (or its synonyms).
 *
 * @param {Object<string, string>} sections - Section map from detectResumeSections
 * @param {string} keyword                  - Canonical keyword (original casing)
 * @param {Object} synonymMap               - { lowercaseKeyword: [synonym1, …] }
 * @returns {string[]} Names of sections that contain the keyword
 */
function findKeywordInSections(sections, keyword, synonymMap = {}) {
  if (!sections || typeof sections !== "object") return [];

  const matchingSections = [];

  for (const [sectionName, sectionText] of Object.entries(sections)) {
    const normalizedSection = normalizeText(sectionText);
    if (keywordExists(normalizedSection, keyword, synonymMap)) {
      matchingSections.push(sectionName);
    }
  }

  return matchingSections;
}

module.exports = {
  normalizeText,
  countWords,
  countCharacters,
  keywordExists,
  detectDuplicates,
  countKeywordFrequency,
  detectResumeSections,
  detectSoftSkills,
  detectContactInfo,
  analyzeFormatting,
  findKeywordInSections,
};
