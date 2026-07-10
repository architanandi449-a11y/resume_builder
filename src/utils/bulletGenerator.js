/**
 * bulletGenerator.js
 * ----------------------------------------------------------------
 * A fully local, rule-based "AI-style" resume bullet generator.
 * No paid API, no network call — just deterministic-but-varied
 * template logic keyed off the technologies the user mentions.
 *
 * Public API:
 *   generateBullets({ projectName, technologies, description, contribution })
 *     -> string[] (3-5 resume bullet points)
 * ----------------------------------------------------------------
 */

// ---- Small seeded PRNG so the same inputs always produce the same
// ---- (but still input-dependent) variety of verbs/phrasing.
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) || 1;
}

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle using a provided rng() => [0,1) function */
function shuffle(array, rng) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ---- Vocabulary pools -------------------------------------------------

const ACTION_VERBS = [
  "Designed",
  "Developed",
  "Implemented",
  "Engineered",
  "Built",
  "Architected",
  "Streamlined",
  "Enhanced",
];

const IMPACT_PHRASES = [
  ", reducing load time by 30%",
  ", improving overall performance by 25%",
  ", increasing user engagement by 20%",
  ", cutting manual effort by 40%",
  ", boosting processing speed by 35%",
  ", reducing errors and downtime by 30%",
  ", supporting 100+ concurrent users",
  ", decreasing response time by 25%",
  ", improving workflow efficiency by 30%",
];

// Keyword -> category map. Keys are matched against a lowercased,
// punctuation-stripped version of each technology the user typed.
const CATEGORY_KEYWORDS = {
  frontend: [
    "react", "vue", "angular", "next.js", "nextjs", "svelte", "tailwind",
    "css", "html", "javascript", "typescript", "redux", "bootstrap", "sass",
  ],
  backend: [
    "node", "node.js", "nodejs", "express", "django", "flask", "fastapi",
    "spring", "spring boot", "php", "ruby on rails", "rails", ".net", "asp.net",
    "nestjs", "graphql",
  ],
  database: [
    "mongodb", "mysql", "postgresql", "postgres", "sql", "sqlite", "firebase",
    "dynamodb", "redis", "oracle", "mariadb",
  ],
  mobile: [
    "react native", "flutter", "swift", "kotlin", "android", "ios", "expo",
  ],
  data_ml: [
    "pandas", "numpy", "tensorflow", "pytorch", "scikit-learn", "sklearn",
    "machine learning", "opencv", "matplotlib", "keras", "data science",
  ],
  cloud_devops: [
    "aws", "azure", "gcp", "docker", "kubernetes", "ci/cd", "jenkins",
    "github actions", "terraform", "nginx", "linux",
  ],
  languages_generic: [
    "python", "c++", "c#", "java", "javascript", "typescript", "go", "rust", "c",
  ],
};

// Category-specific bullet templates. `{techs}` and `{impact}` are
// substituted at generation time; `{verb}` is chosen from ACTION_VERBS.
const CATEGORY_TEMPLATES = {
  frontend:
    "{verb} a responsive, user-friendly interface using {techs}{impact}.",
  backend:
    "{verb} RESTful backend services and APIs using {techs}{impact}.",
  database:
    "{verb} efficient database schemas and queries using {techs} to ensure reliable data storage and retrieval{impact}.",
  mobile:
    "{verb} a cross-platform mobile application using {techs}{impact}.",
  data_ml:
    "{verb} data pipelines and models using {techs} to enable data-driven insights{impact}.",
  cloud_devops:
    "{verb} CI/CD pipelines and deployment infrastructure using {techs}{impact}.",
  api_thirdparty:
    "Integrated {techs} to enable seamless, real-time data exchange within the application{impact}.",
  languages_generic:
    "{verb} core application logic and features using {techs}{impact}.",
};

const FALLBACK_BULLETS = [
  "Collaborated with a team to plan, build, and deliver the project within a defined timeline.",
  "Tested and debugged application features to ensure a smooth, reliable user experience.",
  "Documented code and technical decisions to support long-term maintainability.",
  "Presented the finished project to peers and mentors, clearly explaining technical decisions.",
];

// ---- Text helpers -------------------------------------------------------

function splitTechnologies(raw) {
  return raw
    .split(/,|&|\band\b/gi)
    .map((t) => t.trim())
    .filter(Boolean);
}

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9+.#\s]/g, "").trim();
}

/** Joins a list into "A, B, and C" (Oxford comma), or "A and B", or "A". */
function joinWithAnd(list) {
  if (list.length === 0) return "";
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list.slice(0, -1).join(", ")}, and ${list[list.length - 1]}`;
}

/** Lower-cases the first letter unless it looks like an acronym/proper noun. */
function lowerFirstIfSafe(str) {
  if (!str) return str;
  const firstWord = str.split(" ")[0];
  const looksLikeAcronymOrProper = /^[A-Z0-9]{2,}$/.test(firstWord);
  if (looksLikeAcronymOrProper) return str;
  return str.charAt(0).toLowerCase() + str.slice(1);
}

/** Strips a trailing period/whitespace and caps overly long free text. */
function cleanFreeText(str, maxLen = 130) {
  let cleaned = str.trim().replace(/\.+$/, "");
  if (cleaned.length > maxLen) {
    const truncated = cleaned.slice(0, maxLen);
    const lastSpace = truncated.lastIndexOf(" ");
    cleaned = (lastSpace > 40 ? truncated.slice(0, lastSpace) : truncated) + "…";
  }
  return cleaned;
}

/** Categorizes raw technology strings into buckets, preserving original casing for display. */
function categorizeTechnologies(techList) {
  const buckets = {};
  const usedTechs = new Set();

  for (const tech of techList) {
    const norm = normalize(tech);
    let matchedCategory = null;

    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      if (keywords.some((kw) => norm === kw || norm.includes(kw))) {
        matchedCategory = category;
        break;
      }
    }

    // Anything containing "api" (and not already an obvious frontend/backend
    // keyword) is treated as a third-party API integration.
    if (!matchedCategory && /\bapi\b/i.test(tech)) {
      matchedCategory = "api_thirdparty";
    }

    if (matchedCategory) {
      if (!buckets[matchedCategory]) buckets[matchedCategory] = [];
      buckets[matchedCategory].push(tech);
      usedTechs.add(tech);
    }
  }

  const uncategorized = techList.filter((t) => !usedTechs.has(t));
  return { buckets, uncategorized };
}

// ---- Main generator ------------------------------------------------------

/**
 * @param {Object} input
 * @param {string} input.projectName
 * @param {string} input.technologies  comma-separated list
 * @param {string} input.description   what was built
 * @param {string} input.contribution  the user's personal contribution
 * @returns {string[]} 3–5 ATS-friendly resume bullet points
 */
export function generateBullets({ projectName, technologies, description, contribution }) {
  const techList = splitTechnologies(technologies || "");
  const { buckets, uncategorized } = categorizeTechnologies(techList);

  const seedSource = `${projectName}|${technologies}|${description}|${contribution}`;
  const rng = mulberry32(hashString(seedSource || "resume"));
  const verbPool = shuffle(ACTION_VERBS, rng);
  const impactPool = shuffle(IMPACT_PHRASES, rng);
  let verbIndex = 0;
  let impactIndex = 0;

  const nextVerb = () => verbPool[verbIndex++ % verbPool.length];
  // Only ~2 out of the generated bullets get a measurable-impact clause,
  // so the result reads like a real resume rather than a stats sheet.
  const nextImpact = (allow) => (allow ? impactPool[impactIndex++ % impactPool.length] : "");

  const bullets = [];
  const cleanProject = (projectName || "the project").trim();
  const cleanTechDisplay = joinWithAnd(techList.length ? techList : ["modern web technologies"]);

  // 1) Overview bullet — grounded in the user's own description.
  if (description && description.trim()) {
    const desc = lowerFirstIfSafe(cleanFreeText(description));
    bullets.push(
      `${nextVerb()} ${cleanProject}, ${desc.startsWith("a ") || desc.startsWith("an ") ? desc : `a ${desc}`}, built with ${cleanTechDisplay}.`
    );
  } else {
    bullets.push(`${nextVerb()} ${cleanProject} using ${cleanTechDisplay}.`);
  }

  // 2) One bullet per detected technology category (max 3 to keep it tight).
  const orderedCategories = Object.keys(buckets).sort(
    (a, b) => buckets[b].length - buckets[a].length
  );

  for (const category of orderedCategories.slice(0, 3)) {
    const techs = joinWithAnd(buckets[category]);
    const template = CATEGORY_TEMPLATES[category];
    const allowImpact = bullets.length % 2 === 1; // roughly every other bullet
    const sentence = template
      .replace("{verb}", nextVerb())
      .replace("{techs}", techs)
      .replace("{impact}", nextImpact(allowImpact));
    bullets.push(sentence);
  }

  // If some technologies didn't match any known category, fold them into
  // a generic "core features" bullet so nothing the user typed is ignored.
  if (uncategorized.length && bullets.length < 5) {
    const techs = joinWithAnd(uncategorized);
    bullets.push(
      `${nextVerb()} key project features leveraging ${techs}${nextImpact(bullets.length % 2 === 1)}.`
    );
  }

  // 3) Contribution bullet — grounded in the user's own words.
  if (contribution && contribution.trim()) {
    const contrib = lowerFirstIfSafe(cleanFreeText(contribution));
    bullets.push(
      `${nextVerb()} ${contrib}, directly contributing to the project's functionality and delivery${nextImpact(bullets.length % 2 === 1)}.`
    );
  }

  // 4) Top up with fallback bullets if we're still short of 3.
  const shuffledFallbacks = shuffle(FALLBACK_BULLETS, rng);
  let fallbackIndex = 0;
  while (bullets.length < 3 && fallbackIndex < shuffledFallbacks.length) {
    bullets.push(shuffledFallbacks[fallbackIndex++]);
  }

  // Cap at 5, dedupe just in case, and make sure every bullet ends with a period.
  const deduped = [...new Set(bullets)].slice(0, 5);
  return deduped.map((b) => (b.endsWith(".") ? b : `${b}.`));
}
