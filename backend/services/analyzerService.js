/**
 * Resume Analyzer Service — Production Edition
 *
 * Core business logic for comparing a resume against a role's
 * keyword list and producing the full analysis report.
 *
 * Features:
 *   - Weighted keyword scoring
 *   - Section-aware weight multipliers
 *   - Category-level scores
 *   - Required / Preferred / Bonus grouping
 *   - Difficulty profiling
 *   - Resume completeness scoring
 *   - ATS compatibility scoring
 *   - Keyword frequency analysis
 *   - Skill gap analysis
 *   - Enriched suggestions with resources
 */

const roles = require("../data/roles");
const { getSkillResources } = require("../data/skillResources");
const {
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
} = require("../utils/textProcessor");

// ── Score labels ──────────────────────────────────────────────────────────
const SCORE_LABELS = [
  { min: 90, label: "Excellent Match", color: "#22c55e" },
  { min: 75, label: "Good Match", color: "#3b82f6" },
  { min: 50, label: "Moderate Match", color: "#f59e0b" },
  { min: 0, label: "Needs Improvement", color: "#ef4444" },
];

/** Sections that confer a weight multiplier when keywords appear inside them */
const HIGH_VALUE_SECTIONS = ["Projects", "Experience"];
const SECTION_MULTIPLIER = 1.5;

// ── Role helpers ──────────────────────────────────────────────────────────

/**
 * Look up a role by its id.
 * @param {string} roleId
 * @returns {Object|undefined}
 */
function getRoleById(roleId) {
  return roles.find((r) => r.id === roleId);
}

/**
 * Return all available roles (id + title + keyword count).
 * @returns {Array<{id: string, title: string, keywordCount: number}>}
 */
function getAllRoles() {
  return roles.map((r) => {
    let keywordCount = 0;
    for (const category of Object.values(r.categories)) {
      keywordCount += category.length;
    }
    return { id: r.id, title: r.title, keywordCount };
  });
}

/**
 * Return full role details including its categorized keyword list.
 * @param {string} roleId
 * @returns {Object|null}
 */
function getRoleDetails(roleId) {
  const role = getRoleById(roleId);
  if (!role) return null;

  let keywordCount = 0;
  for (const category of Object.values(role.categories)) {
    keywordCount += category.length;
  }

  return {
    id: role.id,
    title: role.title,
    categories: role.categories,
    keywordCount,
  };
}

// ── Flatten helper ────────────────────────────────────────────────────────

/**
 * Flatten all keywords from a role's categories into a single array,
 * each enriched with its category name.
 *
 * @param {Object} categories - { "Category Name": [{name, weight, priority, difficulty}] }
 * @returns {Array<{name, weight, priority, difficulty, category}>}
 */
function flattenKeywords(categories) {
  const flat = [];
  for (const [categoryName, keywords] of Object.entries(categories)) {
    for (const kw of keywords) {
      flat.push({ ...kw, category: categoryName });
    }
  }
  return flat;
}

// ── Label helper ──────────────────────────────────────────────────────────

function getScoreLabel(score) {
  return (
    SCORE_LABELS.find((s) => score >= s.min) ||
    SCORE_LABELS[SCORE_LABELS.length - 1]
  );
}

// ── Core analysis ─────────────────────────────────────────────────────────

/**
 * Perform a full, production-grade resume analysis.
 *
 * @param {string} resumeText - Raw resume text (un-normalized)
 * @param {string} roleId     - Selected role id
 * @returns {{ success: boolean, data?: Object, error?: string }}
 */
function analyzeResume(resumeText, roleId) {
  // ── Validation ──────────────────────────────────────────────
  if (!roleId) {
    return { success: false, error: "Please select a target job role." };
  }

  const role = getRoleById(roleId);
  if (!role) {
    return {
      success: false,
      error: `Unknown role "${roleId}". Please select a valid job role.`,
    };
  }

  if (!resumeText || typeof resumeText !== "string") {
    return {
      success: false,
      error:
        "Resume text is required. Please upload a file or paste your resume.",
    };
  }

  const trimmed = resumeText.trim();
  if (trimmed.length === 0) {
    return { success: false, error: "Resume text cannot be empty." };
  }

  const wordCount = countWords(trimmed);
  if (wordCount < 20) {
    return {
      success: false,
      error: `Resume is too short (${wordCount} words). Please provide a more detailed resume (minimum 20 words).`,
    };
  }

  // ── Normalize & detect sections ─────────────────────────────
  const normalized = normalizeText(trimmed);
  const sectionResult = detectResumeSections(trimmed);
  const contactInfo = detectContactInfo(trimmed);
  const formattingResult = analyzeFormatting(trimmed);
  const softSkillResult = detectSoftSkills(normalized);

  // ── Flatten keywords ────────────────────────────────────────
  const allKeywords = flattenKeywords(role.categories);
  const synonymMap = role.synonyms || {};

  // ── Keyword matching with frequency & section awareness ─────
  const keywordResults = [];
  let totalWeight = 0;
  let matchedWeight = 0;

  for (const kw of allKeywords) {
    const found = keywordExists(normalized, kw.name, synonymMap);
    const frequency = found
      ? countKeywordFrequency(normalized, kw.name, synonymMap)
      : 0;
    const foundInSections = found
      ? findKeywordInSections(sectionResult.sections, kw.name, synonymMap)
      : [];

    // Section-aware weight: bonus if found in Projects or Experience
    const inHighValueSection = foundInSections.some((s) =>
      HIGH_VALUE_SECTIONS.includes(s)
    );
    const effectiveWeight = found
      ? inHighValueSection
        ? kw.weight * SECTION_MULTIPLIER
        : kw.weight
      : 0;

    totalWeight += kw.weight;
    matchedWeight += effectiveWeight;

    keywordResults.push({
      name: kw.name,
      category: kw.category,
      weight: kw.weight,
      effectiveWeight: found ? effectiveWeight : 0,
      priority: kw.priority,
      difficulty: kw.difficulty,
      found,
      frequency,
      foundInSections,
    });
  }

  // ── Overall weighted score ──────────────────────────────────
  // Cap at 100 since section multipliers can push above
  const overallPercentage = Math.min(
    100,
    totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0
  );
  const overallLabel = getScoreLabel(overallPercentage);

  // ── Category scores ─────────────────────────────────────────
  const categoryScores = {};
  for (const [categoryName, keywords] of Object.entries(role.categories)) {
    const catResults = keywordResults.filter(
      (kr) => kr.category === categoryName
    );
    const catTotal = catResults.length;
    const catMatched = catResults.filter((kr) => kr.found).length;
    const catPercentage =
      catTotal > 0 ? Math.round((catMatched / catTotal) * 100) : 0;

    categoryScores[categoryName] = {
      total: catTotal,
      matched: catMatched,
      missing: catTotal - catMatched,
      percentage: catPercentage,
      matchedList: catResults.filter((kr) => kr.found).map((kr) => kr.name),
      missingList: catResults.filter((kr) => !kr.found).map((kr) => kr.name),
    };
  }

  // ── Priority breakdown ──────────────────────────────────────
  const priorityBreakdown = {};
  for (const priority of ["required", "preferred", "bonus"]) {
    const subset = keywordResults.filter((kr) => kr.priority === priority);
    const matched = subset.filter((kr) => kr.found);
    const missed = subset.filter((kr) => !kr.found);
    const pctg =
      subset.length > 0
        ? Math.round((matched.length / subset.length) * 100)
        : 0;

    priorityBreakdown[priority] = {
      total: subset.length,
      matched: matched.map((kr) => kr.name),
      missing: missed.map((kr) => kr.name),
      score: pctg,
    };
  }

  // ── Difficulty profile ──────────────────────────────────────
  const matchedKeywords = keywordResults.filter((kr) => kr.found);
  const difficultyBreakdown = {
    beginner: matchedKeywords.filter((kr) => kr.difficulty === "beginner")
      .length,
    intermediate: matchedKeywords.filter(
      (kr) => kr.difficulty === "intermediate"
    ).length,
    advanced: matchedKeywords.filter((kr) => kr.difficulty === "advanced")
      .length,
  };

  // Determine the dominant difficulty level
  let difficultyLevel = "beginner";
  if (difficultyBreakdown.advanced >= 3) {
    difficultyLevel = "advanced";
  } else if (
    difficultyBreakdown.intermediate >= 3 ||
    difficultyBreakdown.advanced >= 1
  ) {
    difficultyLevel = "intermediate";
  }

  // ── Resume completeness score ───────────────────────────────
  const importantSections = [
    "Contact Information",
    "Professional Summary",
    "Skills",
    "Education",
    "Projects",
    "Experience",
    "Certifications",
    "Achievements",
  ];

  // Also check for linked profiles
  const completenessItems = [
    ...importantSections.map((name) => ({
      name,
      present: sectionResult.detected.includes(name),
    })),
    { name: "Email", present: contactInfo.email !== null },
    { name: "Phone", present: contactInfo.phone !== null },
    { name: "LinkedIn", present: contactInfo.linkedin !== null },
    { name: "GitHub", present: contactInfo.github !== null },
    { name: "Portfolio", present: contactInfo.portfolio !== null },
  ];

  const completenessPresent = completenessItems.filter((c) => c.present);
  const completenessMissing = completenessItems.filter((c) => !c.present);
  const completenessPercentage = Math.round(
    (completenessPresent.length / completenessItems.length) * 100
  );

  // ── ATS compatibility score ─────────────────────────────────
  // Weighted composite: keyword score (50%) + completeness (30%) + formatting (20%)
  const formattingChecks = formattingResult.checks || {};
  const formattingPassCount = Object.values(formattingChecks).filter(
    Boolean
  ).length;
  const formattingTotalChecks = Object.keys(formattingChecks).length || 1;
  const formattingScore = Math.round(
    (formattingPassCount / formattingTotalChecks) * 100
  );

  const atsPercentage = Math.round(
    overallPercentage * 0.5 +
      completenessPercentage * 0.3 +
      formattingScore * 0.2
  );

  // ── Skill gap analysis ──────────────────────────────────────
  const skillGap = {};
  for (const kr of keywordResults) {
    if (!kr.found && kr.category !== "Soft Skills") {
      if (!skillGap[kr.category]) {
        skillGap[kr.category] = [];
      }
      skillGap[kr.category].push(kr.name);
    }
  }

  // ── Enriched suggestions ────────────────────────────────────
  const suggestions = [];
  const missingKeywords = keywordResults.filter((kr) => !kr.found);

  for (const kr of missingKeywords) {
    const key = kr.name.toLowerCase();
    
    // First try the role-specific suggestion, then fallback to global skill resources
    let roleSuggestion = role.suggestions && role.suggestions[key]
        ? role.suggestions[key]
        : null;

    if (typeof roleSuggestion === "string") {
      roleSuggestion = { tip: roleSuggestion, resources: [] };
    }

    if (!roleSuggestion) {
      roleSuggestion = getSkillResources(kr.name);
    }

    suggestions.push({
      keyword: kr.name,
      category: kr.category,
      priority: kr.priority,
      tip: roleSuggestion.tip || `Consider adding "${kr.name}" to your resume to improve your match for ${role.title}.`,
      resources: roleSuggestion.resources || [],
      project: roleSuggestion.project || null,
      practiceTime: roleSuggestion.practiceTime || null,
    });
  }

  // ── Duplicate detection ─────────────────────────────────────
  const allKeywordNames = allKeywords.map((kw) => kw.name);
  const duplicates = detectDuplicates(normalized, allKeywordNames);

  // ── Statistics ──────────────────────────────────────────────
  const charCount = countCharacters(trimmed);

  // ── Build response ──────────────────────────────────────────
  return {
    success: true,
    data: {
      role: {
        id: role.id,
        title: role.title,
      },
      overallScore: {
        percentage: overallPercentage,
        label: overallLabel.label,
        color: overallLabel.color,
      },
      atsScore: {
        percentage: atsPercentage,
        label: getScoreLabel(atsPercentage).label,
        color: getScoreLabel(atsPercentage).color,
        warnings: formattingResult.warnings,
        tips: formattingResult.tips,
      },
      completenessScore: {
        percentage: completenessPercentage,
        present: completenessPresent.map((c) => c.name),
        missing: completenessMissing.map((c) => c.name),
      },
      categoryScores,
      priorityBreakdown,
      difficultyProfile: {
        level: difficultyLevel,
        breakdown: difficultyBreakdown,
      },
      keywordResults,
      softSkills: softSkillResult,
      contactInfo,
      sectionDetection: {
        detected: sectionResult.detected,
        missing: sectionResult.missing,
      },
      formattingAnalysis: {
        warnings: formattingResult.warnings,
        tips: formattingResult.tips,
        checks: formattingResult.checks,
      },
      skillGap,
      suggestions,
      duplicates,
      statistics: {
        totalKeywords: allKeywords.length,
        matchedKeywords: matchedKeywords.length,
        missingKeywords: missingKeywords.length,
        wordCount,
        characterCount: charCount,
        suggestionCount: suggestions.length,
        overallScore: overallPercentage,
      },
      analyzedAt: new Date().toISOString(),
    },
  };
}

module.exports = {
  getAllRoles,
  getRoleDetails,
  analyzeResume,
};
