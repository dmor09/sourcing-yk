const DEFAULT_KEYWORDS = {
  pm: [
    "product manager",
    "product lead",
    "product owner",
    "head of product",
    "vp product",
    "chief product officer",
  ],
  founder: ["founder", "co-founder", "cofounder", "founding", "builder"],
  swe: ["software engineer", "engineer", "developer", "swe"],
  techDegree: [
    "computer science",
    "cs",
    "software engineering",
    "electrical engineering",
    "engineering",
    "math",
    "statistics",
    "physics",
    "data science",
  ],
  topUniversities: [
    "Top Global CS",
    "Stanford",
    "MIT",
    "Harvard",
    "UC Berkeley",
    "Berkeley",
    "Carnegie Mellon",
    "Caltech",
    "Princeton",
    "Yale",
    "Columbia",
    "Cornell",
    "UPenn",
    "University of Pennsylvania",
    "UCLA",
    "University of Chicago",
    "Oxford",
    "Cambridge",
    "University of Washington",
    "Georgia Tech",
    "Georgia Institute of Technology",
    "University of Illinois Urbana-Champaign",
    "UIUC",
    "University of Texas at Austin",
    "UT Austin",
    "University of Michigan",
    "University of Wisconsin Madison",
    "University of Wisconsin-Madison",
    "Purdue University",
    "University of Maryland",
    "University of California San Diego",
    "UC San Diego",
    "University of California Santa Barbara",
    "UC Santa Barbara",
    "University of California Irvine",
    "UC Irvine",
    "University of California Davis",
    "UC Davis",
    "University of Southern California",
    "USC",
    "University of North Carolina at Chapel Hill",
    "UNC Chapel Hill",
    "University of Virginia",
    "Virginia Tech",
    "University of Minnesota",
    "University of Pennsylvania",
    "University of Toronto",
    "University of Waterloo",
    "University of British Columbia",
    "UBC",
    "ETH Zurich",
    "EPFL",
    "National University of Singapore",
    "NUS",
    "Nanyang Technological University",
    "NTU",
    "Tsinghua University",
    "Peking University",
    "University of Edinburgh",
    "University College London",
    "UCL",
    "Imperial College London",
    "University of Melbourne",
    "Australian National University",
    "ANU",
    "University of New South Wales",
    "UNSW",
    "University of Sydney",
    "Hong Kong University of Science and Technology",
    "HKUST",
    "Chinese University of Hong Kong",
    "CUHK",
    "Seoul National University",
    "KAIST",
    "Technion",
    "Tel Aviv University",
    "University of Tokyo",
    "Tokyo Institute of Technology",
    "Osaka University",
    "University of Hong Kong",
    "HKU",
    "Y Combinator",
    "YC",
    "University of Zurich",
    "LMU Munich",
    "Technical University of Munich",
    "TUM",
  ],
  locations: [
    "san francisco",
    "sf",
    "bay area",
    "new york",
    "nyc",
    "manhattan",
    "brooklyn",
  ],
};

const TOP_GLOBAL_CS = [
  "Oxford",
  "Cambridge",
  "ETH Zurich",
  "EPFL",
  "National University of Singapore",
  "NUS",
  "Nanyang Technological University",
  "NTU",
  "Tsinghua University",
  "Peking University",
  "University of Edinburgh",
  "University College London",
  "UCL",
  "Imperial College London",
  "University of Melbourne",
  "Australian National University",
  "ANU",
  "University of New South Wales",
  "UNSW",
  "University of Sydney",
  "Hong Kong University of Science and Technology",
  "HKUST",
  "University of Hong Kong",
  "HKU",
  "University of Toronto",
  "University of Waterloo",
  "University of British Columbia",
  "UBC",
];

const TERM_GROUPS = {
  topUniversities: {
    "Top Global CS": TOP_GLOBAL_CS,
  },
};

const fieldAliases = {
  name: ["name", "full name"],
  company: ["company", "current company", "employer"],
  university: [
    "university",
    "universities",
    "school",
    "school name",
    "college",
    "college name",
    "alma mater",
    "education",
    "edu",
    "uni",
  ],
  title: ["job title", "title", "current title", "position"],
  location: ["location", "city", "metro"],
  degree: ["degree", "major", "field of study", "study"],
  email: [
    "email",
    "email address",
    "e-mail",
    "e-mail address",
    "mail",
    "work email",
    "personal email",
    "professional email",
  ],
  linkedin: ["linkedin", "linkedin url", "linkedin profile", "profile url"],
  previousTitles: [
    "previous titles",
    "previous title",
    "past titles",
    "experience",
    "career summary",
  ],
};

const state = {
  rows: [],
  scoredRows: [],
  mapping: {},
  reachOut: new Map(),
};

const elements = {
  csvFile: document.getElementById("csvFile"),
  minScore: document.getElementById("minScore"),
  topN: document.getElementById("topN"),
  downloadBtn: document.getElementById("downloadBtn"),
  resultCount: document.getElementById("resultCount"),
  resultsBody: document.getElementById("resultsBody"),
  mappingSection: document.getElementById("mappingSection"),
  statTotal: document.getElementById("statTotal"),
  statAverage: document.getElementById("statAverage"),
  statTop: document.getElementById("statTop"),
  statReachOut: document.getElementById("statReachOut"),
  mapName: document.getElementById("mapName"),
  mapCompany: document.getElementById("mapCompany"),
  mapUniversity: document.getElementById("mapUniversity"),
  mapTitle: document.getElementById("mapTitle"),
  mapLocation: document.getElementById("mapLocation"),
  mapEmail: document.getElementById("mapEmail"),
  mapDegree: document.getElementById("mapDegree"),
  mapPreviousTitles: document.getElementById("mapPreviousTitles"),
  mapLinkedIn: document.getElementById("mapLinkedIn"),
  wPm: document.getElementById("wPm"),
  wTopUni: document.getElementById("wTopUni"),
  wTechDeg: document.getElementById("wTechDeg"),
  wFounder: document.getElementById("wFounder"),
  wLocation: document.getElementById("wLocation"),
  wIdeal: document.getElementById("wIdeal"),
  pmKeywordList: document.getElementById("pmKeywordList"),
  founderKeywordList: document.getElementById("founderKeywordList"),
  sweKeywordList: document.getElementById("sweKeywordList"),
  techDegreeKeywordList: document.getElementById("techDegreeKeywordList"),
  topUniversityList: document.getElementById("topUniversityList"),
  locationKeywordList: document.getElementById("locationKeywordList"),
  pmKeywordChips: document.getElementById("pmKeywordChips"),
  founderKeywordChips: document.getElementById("founderKeywordChips"),
  sweKeywordChips: document.getElementById("sweKeywordChips"),
  techDegreeKeywordChips: document.getElementById("techDegreeKeywordChips"),
  topUniversityChips: document.getElementById("topUniversityChips"),
  locationKeywordChips: document.getElementById("locationKeywordChips"),
  pmKeywordSummary: document.getElementById("pmKeywordSummary"),
  founderKeywordSummary: document.getElementById("founderKeywordSummary"),
  sweKeywordSummary: document.getElementById("sweKeywordSummary"),
  techDegreeKeywordSummary: document.getElementById("techDegreeKeywordSummary"),
  topUniversitySummary: document.getElementById("topUniversitySummary"),
  locationKeywordSummary: document.getElementById("locationKeywordSummary"),
  pmKeywordAdd: document.getElementById("pmKeywordAdd"),
  founderKeywordAdd: document.getElementById("founderKeywordAdd"),
  sweKeywordAdd: document.getElementById("sweKeywordAdd"),
  techDegreeKeywordAdd: document.getElementById("techDegreeKeywordAdd"),
  topUniversityAdd: document.getElementById("topUniversityAdd"),
  locationKeywordAdd: document.getElementById("locationKeywordAdd"),
  pmKeywordAddBtn: document.getElementById("pmKeywordAddBtn"),
  founderKeywordAddBtn: document.getElementById("founderKeywordAddBtn"),
  sweKeywordAddBtn: document.getElementById("sweKeywordAddBtn"),
  techDegreeKeywordAddBtn: document.getElementById("techDegreeKeywordAddBtn"),
  topUniversityAddBtn: document.getElementById("topUniversityAddBtn"),
  locationKeywordAddBtn: document.getElementById("locationKeywordAddBtn"),
  csvFileName: document.getElementById("csvFileName"),
};

const termConfigs = [
  {
    key: "pmKeywords",
    list: "pmKeywordList",
    chips: "pmKeywordChips",
    summary: "pmKeywordSummary",
    addInput: "pmKeywordAdd",
    addButton: "pmKeywordAddBtn",
    defaults: DEFAULT_KEYWORDS.pm,
  },
  {
    key: "founderKeywords",
    list: "founderKeywordList",
    chips: "founderKeywordChips",
    summary: "founderKeywordSummary",
    addInput: "founderKeywordAdd",
    addButton: "founderKeywordAddBtn",
    defaults: DEFAULT_KEYWORDS.founder,
  },
  {
    key: "sweKeywords",
    list: "sweKeywordList",
    chips: "sweKeywordChips",
    summary: "sweKeywordSummary",
    addInput: "sweKeywordAdd",
    addButton: "sweKeywordAddBtn",
    defaults: DEFAULT_KEYWORDS.swe,
  },
  {
    key: "techDegreeKeywords",
    list: "techDegreeKeywordList",
    chips: "techDegreeKeywordChips",
    summary: "techDegreeKeywordSummary",
    addInput: "techDegreeKeywordAdd",
    addButton: "techDegreeKeywordAddBtn",
    defaults: DEFAULT_KEYWORDS.techDegree,
  },
  {
    key: "topUniversities",
    list: "topUniversityList",
    chips: "topUniversityChips",
    summary: "topUniversitySummary",
    addInput: "topUniversityAdd",
    addButton: "topUniversityAddBtn",
    defaults: DEFAULT_KEYWORDS.topUniversities,
  },
  {
    key: "locationKeywords",
    list: "locationKeywordList",
    chips: "locationKeywordChips",
    summary: "locationKeywordSummary",
    addInput: "locationKeywordAdd",
    addButton: "locationKeywordAddBtn",
    defaults: DEFAULT_KEYWORDS.locations,
  },
];

const termState = {};

function initTermState() {
  termConfigs.forEach(({ key, defaults }) => {
    termState[key] = {
      terms: [...defaults],
      selected: new Set(defaults),
    };
  });
}

function setDefaults() {
  initTermState();
  renderAllTermLists();
}

function normalize(value) {
  if (!value) return "";
  return String(value).toLowerCase().trim();
}

function normalizeHeader(value) {
  return normalize(value).replace(/[^a-z0-9]+/g, " ").trim();
}

function renderSelectedChips(key, chipsEl, summaryEl) {
  const selected = Array.from(termState[key].selected);
  const groupTerms = TERM_GROUPS[key] || {};
  chipsEl.innerHTML = "";
  if (selected.length === 0) {
    summaryEl.textContent = "Choose terms";
    summaryEl.style.display = "inline";
    return;
  }
  summaryEl.textContent = "";
  summaryEl.style.display = "none";
  selected.forEach((term) => {
    if (groupTerms[term]) {
      const chip = document.createElement("span");
      chip.className = "selected-chip";
      chip.textContent = term;
      chipsEl.appendChild(chip);
      return;
    }
    const isGrouped = Object.values(groupTerms).some((terms) =>
      terms.includes(term)
    );
    if (isGrouped && selected.some((value) => groupTerms[value])) {
      return;
    }
    const chip = document.createElement("span");
    chip.className = "selected-chip";
    const text = document.createElement("span");
    text.textContent = term;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${term}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      termState[key].selected.delete(term);
      renderAllTermLists();
      if (state.rows?.length) {
        scoreAll();
      }
    });

    chip.appendChild(text);
    chip.appendChild(removeButton);
    chipsEl.appendChild(chip);
  });
}

function renderTermList(key, listEl, chipsEl, summaryEl) {
  const state = termState[key];
  listEl.innerHTML = "";
  const groupTerms = TERM_GROUPS[key] || {};
  const selectableTerms = state.terms.filter((term) => !groupTerms[term]);

  const selectAllLabel = document.createElement("label");
  selectAllLabel.className = "term-item";

  const selectAllCheckbox = document.createElement("input");
  selectAllCheckbox.type = "checkbox";
  const selectedCount = Array.from(state.selected).filter(
    (term) => !groupTerms[term]
  ).length;
  const allSelected =
    selectableTerms.length > 0 && selectedCount === selectableTerms.length;
  const someSelected =
    selectedCount > 0 && selectedCount < selectableTerms.length;
  selectAllCheckbox.checked = allSelected;
  selectAllCheckbox.indeterminate = someSelected;
  selectAllCheckbox.addEventListener("change", () => {
    if (selectAllCheckbox.checked) {
      state.selected = new Set(selectableTerms);
    } else {
      state.selected = new Set();
    }
    renderTermList(key, listEl, chipsEl, summaryEl);
    if (state.rows?.length) {
      scoreAll();
    }
  });

  const selectAllText = document.createElement("span");
  selectAllText.textContent = "Select all";

  selectAllLabel.appendChild(selectAllCheckbox);
  selectAllLabel.appendChild(selectAllText);
  listEl.appendChild(selectAllLabel);

  const divider = document.createElement("div");
  divider.className = "term-divider";
  listEl.appendChild(divider);

  state.terms.forEach((term) => {
    const label = document.createElement("label");
    label.className = "term-item";
    if (groupTerms[term]) {
      label.classList.add("term-group");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.selected.has(term);
    checkbox.addEventListener("change", () => {
      if (groupTerms[term]) {
        if (checkbox.checked) {
          state.selected.add(term);
          groupTerms[term].forEach((groupTerm) =>
            state.selected.add(groupTerm)
          );
        } else {
          state.selected.delete(term);
          groupTerms[term].forEach((groupTerm) =>
            state.selected.delete(groupTerm)
          );
        }
      } else if (checkbox.checked) {
        state.selected.add(term);
      } else {
        state.selected.delete(term);
      }
      if (chipsEl && summaryEl) {
        renderSelectedChips(key, chipsEl, summaryEl);
      }
      if (state.rows?.length) {
        scoreAll();
      }
    });

    const text = document.createElement("span");
    text.textContent = term;

    label.appendChild(checkbox);
    label.appendChild(text);
    listEl.appendChild(label);
  });

  if (chipsEl && summaryEl) {
    renderSelectedChips(key, chipsEl, summaryEl);
  }
}

function renderAllTermLists() {
  termConfigs.forEach(({ key, list, chips, summary }) => {
    const listEl = elements[list];
    const chipsEl = elements[chips];
    const summaryEl = elements[summary];
    if (listEl) {
      renderTermList(key, listEl, chipsEl, summaryEl);
    }
  });
}

function addTerm(key, value) {
  const state = termState[key];
  const existing = state.terms.find(
    (term) => term.toLowerCase() === value.toLowerCase()
  );
  if (!existing) {
    state.terms.push(value);
  }
  state.selected.add(existing || value);
}

function getSelectedTerms(key) {
  const selected = Array.from(termState[key]?.selected || []);
  const groupTerms = TERM_GROUPS[key] || {};
  const expanded = new Set(
    selected.filter((term) => !groupTerms[term] && term !== undefined)
  );
  selected.forEach((term) => {
    if (groupTerms[term]) {
      groupTerms[term].forEach((groupTerm) => expanded.add(groupTerm));
    }
  });
  return Array.from(expanded);
}

function findHeaderMatch(headers, aliases) {
  const normalizedHeaders = headers.map((header) => ({
    raw: header,
    normalized: normalizeHeader(header),
  }));

  for (const alias of aliases) {
    const exact = normalizedHeaders.find(
      (header) => header.normalized === normalizeHeader(alias)
    );
    if (exact) return exact.raw;
  }

  for (const alias of aliases) {
    const partial = normalizedHeaders.find((header) =>
      header.normalized.includes(normalizeHeader(alias))
    );
    if (partial) return partial.raw;
  }

  return "";
}

function setMappingOptions(headers) {
  const selects = [
    elements.mapName,
    elements.mapCompany,
    elements.mapUniversity,
    elements.mapTitle,
    elements.mapLocation,
    elements.mapEmail,
    elements.mapDegree,
    elements.mapPreviousTitles,
    elements.mapLinkedIn,
  ];

  selects.forEach((select) => {
    select.innerHTML = "";
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = "—";
    select.appendChild(empty);

    headers.forEach((header) => {
      const option = document.createElement("option");
      option.value = header;
      option.textContent = header;
      select.appendChild(option);
    });
  });
}

function initializeMapping(headers) {
  const mapping = {};
  Object.entries(fieldAliases).forEach(([target, aliases]) => {
    mapping[target] = findHeaderMatch(headers, aliases);
  });
  state.mapping = mapping;

  elements.mapName.value = mapping.name || "";
  elements.mapCompany.value = mapping.company || "";
  elements.mapUniversity.value = mapping.university || "";
  elements.mapTitle.value = mapping.title || "";
  elements.mapLocation.value = mapping.location || "";
  elements.mapEmail.value = mapping.email || "";
  elements.mapDegree.value = mapping.degree || "";
  elements.mapPreviousTitles.value = mapping.previousTitles || "";
  elements.mapLinkedIn.value = mapping.linkedin || "";
}

function updateMappingFromUI() {
  state.mapping = {
    name: elements.mapName.value,
    company: elements.mapCompany.value,
    university: elements.mapUniversity.value,
    title: elements.mapTitle.value,
    location: elements.mapLocation.value,
    email: elements.mapEmail.value,
    degree: elements.mapDegree.value,
    previousTitles: elements.mapPreviousTitles.value,
    linkedin: elements.mapLinkedIn.value,
  };
}

function mapRow(row) {
  const mapped = {};
  Object.entries(state.mapping).forEach(([key, header]) => {
    mapped[key] = header && row[header] !== undefined ? row[header] : "";
  });
  return mapped;
}

function keywordMatch(value, keywords) {
  const text = normalize(value);
  if (!text) return false;
  return keywords.some((keyword) => text.includes(normalize(keyword)));
}

function scoreRow(row, config) {
  const signals = [];
  const titleText = `${row.title} ${row.previousTitles}`.trim();
  const locationText = `${row.location}`.trim();
  const degreeText = `${row.degree}`.trim();
  const universityText = `${row.university}`.trim();

  const hasPm = keywordMatch(titleText, config.pmKeywords);
  const hasFounder = keywordMatch(titleText, config.founderKeywords);
  const hasSwe = keywordMatch(titleText, config.sweKeywords);
  const hasTopUni = keywordMatch(universityText, config.topUniversities);
  const hasTechDegree = keywordMatch(degreeText, config.techDegreeKeywords);
  const inTargetLocation = keywordMatch(locationText, config.locationKeywords);

  const idealPath = hasSwe && hasPm && hasFounder && (hasTechDegree || hasTopUni);

  let total = 0;
  if (hasPm) {
    total += config.weights.pm;
    signals.push("PM experience");
  }
  if (hasTopUni) {
    total += config.weights.topUni;
    signals.push("Top university");
  }
  if (hasTechDegree) {
    total += config.weights.techDegree;
    signals.push("Technical degree");
  }
  if (hasFounder) {
    total += config.weights.founder;
    signals.push("Founder/builder");
  }
  if (inTargetLocation) {
    total += config.weights.location;
    signals.push("SF/NYC");
  }
  if (idealPath) {
    total += config.weights.ideal;
    signals.push("Ideal path");
  }

  return {
    score: Math.min(total, 100),
    signals,
  };
}

function buildConfig() {
  return {
    weights: {
      pm: Number(elements.wPm.value) || 0,
      topUni: Number(elements.wTopUni.value) || 0,
      techDegree: Number(elements.wTechDeg.value) || 0,
      founder: Number(elements.wFounder.value) || 0,
      location: Number(elements.wLocation.value) || 0,
      ideal: Number(elements.wIdeal.value) || 0,
    },
    pmKeywords: getSelectedTerms("pmKeywords"),
    founderKeywords: getSelectedTerms("founderKeywords"),
    sweKeywords: getSelectedTerms("sweKeywords"),
    techDegreeKeywords: getSelectedTerms("techDegreeKeywords"),
    topUniversities: getSelectedTerms("topUniversities"),
    locationKeywords: getSelectedTerms("locationKeywords"),
  };
}

function renderResults() {
  const minScore = Number(elements.minScore.value) || 0;
  const topN = Number(elements.topN.value) || state.scoredRows.length;

  const filtered = state.scoredRows
    .filter((row) => row.score >= minScore)
    .slice(0, topN);

  elements.resultsBody.innerHTML = "";
  filtered.forEach((row) => {
    const tr = document.createElement("tr");

    const outreachCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.reachOut.get(row.__rowId) === true;
    checkbox.addEventListener("change", () => {
      state.reachOut.set(row.__rowId, checkbox.checked);
      renderResults();
    });
    outreachCell.appendChild(checkbox);
    tr.appendChild(outreachCell);

    const scoreCell = document.createElement("td");
    scoreCell.textContent = row.score;
    tr.appendChild(scoreCell);

    const nameCell = document.createElement("td");
    nameCell.className = "col-name";
    if (row.linkedin) {
      const link = document.createElement("a");
      link.href = row.linkedin;
      link.textContent = row.name || "Profile";
      link.target = "_blank";
      link.rel = "noreferrer";
      nameCell.appendChild(link);
    } else {
      nameCell.textContent = row.name || "-";
    }
    tr.appendChild(nameCell);

    const companyCell = document.createElement("td");
    companyCell.textContent = row.company || "-";
    tr.appendChild(companyCell);

    const titleCell = document.createElement("td");
    titleCell.textContent = row.title || "-";
    tr.appendChild(titleCell);

    const uniCell = document.createElement("td");
    uniCell.textContent = row.university || "-";
    tr.appendChild(uniCell);

    const locationCell = document.createElement("td");
    locationCell.textContent = row.location || "-";
    tr.appendChild(locationCell);

    const emailCell = document.createElement("td");
    emailCell.textContent = row.email || "-";
    tr.appendChild(emailCell);

    const signalCell = document.createElement("td");
    (row.signalList || []).forEach((signal) => {
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = signal;
      signalCell.appendChild(pill);
    });
    tr.appendChild(signalCell);

    elements.resultsBody.appendChild(tr);
  });

  elements.resultCount.textContent = `${filtered.length} candidates`;
  elements.downloadBtn.disabled = filtered.length === 0;

  const total = state.scoredRows.length;
  const topScore = state.scoredRows[0]?.score ?? 0;
  const average =
    total === 0
      ? 0
      : Math.round(
          state.scoredRows.reduce((sum, row) => sum + row.score, 0) / total
        );
  const reachOutCount = Array.from(state.reachOut.values()).filter(Boolean)
    .length;

  elements.statTotal.textContent = total;
  elements.statAverage.textContent = average;
  elements.statTop.textContent = topScore;
  elements.statReachOut.textContent = reachOutCount;
}

function scoreAll() {
  const config = buildConfig();
  const scored = state.rows.map((row) => {
    const mapped = mapRow(row);
    const { score, signals } = scoreRow(mapped, config);
    return {
      ...row,
      score,
      signalList: signals,
      signals: signals.join("; "),
      name: mapped.name,
      company: mapped.company,
      university: mapped.university,
      title: mapped.title,
      location: mapped.location,
      email: mapped.email,
      degree: mapped.degree,
      previousTitles: mapped.previousTitles,
      linkedin: mapped.linkedin,
    };
  });

  state.scoredRows = scored.sort((a, b) => b.score - a.score);
  renderResults();
}

function handleFile(file) {
  if (!file) return;
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      const headers = results.meta?.fields?.length
        ? results.meta.fields
        : Object.keys(results.data[0] || {});
      setMappingOptions(headers);
      initializeMapping(headers);
      elements.mappingSection.classList.remove("hidden");

      state.reachOut = new Map();
      state.rows = results.data.map((row, index) => ({
        __rowId: index,
        ...row,
      }));
      scoreAll();
    },
  });
}

function downloadCsv() {
  const minScore = Number(elements.minScore.value) || 0;
  const topN = Number(elements.topN.value) || state.scoredRows.length;

  const rows = state.scoredRows
    .filter((row) => row.score >= minScore)
    .slice(0, topN)
    .map((row) => {
      const { __rowId, signalList, ...rest } = row;
      return {
        ...rest,
        reach_out: state.reachOut.get(__rowId) ? "yes" : "no",
      };
    });

  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "scored_candidates.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function bindEvents() {
  elements.csvFile.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file && elements.csvFileName) {
      elements.csvFileName.textContent = file.name;
    }
    handleFile(file);
  });

  [
    elements.mapName,
    elements.mapCompany,
    elements.mapUniversity,
    elements.mapTitle,
    elements.mapLocation,
    elements.mapDegree,
    elements.mapPreviousTitles,
    elements.mapLinkedIn,
  ].forEach((select) => {
    select.addEventListener("change", () => {
      updateMappingFromUI();
      if (state.rows.length) {
        scoreAll();
      }
    });
  });

  [
    elements.minScore,
    elements.topN,
    elements.wPm,
    elements.wTopUni,
    elements.wTechDeg,
    elements.wFounder,
    elements.wLocation,
    elements.wIdeal,
  ].forEach((input) => {
    input.addEventListener("input", () => {
      if (state.rows.length) {
        scoreAll();
      }
    });
  });

  termConfigs.forEach(({ key, list, chips, summary, addInput, addButton }) => {
    const listEl = elements[list];
    const chipsEl = elements[chips];
    const summaryEl = elements[summary];
    const inputEl = elements[addInput];
    const buttonEl = elements[addButton];
    if (!listEl || !inputEl || !buttonEl) return;

    buttonEl.addEventListener("click", () => {
      const value = inputEl.value.trim();
      if (!value) return;
      addTerm(key, value);
      inputEl.value = "";
      renderTermList(key, listEl, chipsEl, summaryEl);
      if (state.rows.length) {
        scoreAll();
      }
    });

    inputEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        buttonEl.click();
      }
    });
  });

  document.addEventListener("click", (event) => {
    const dropdown = event.target.closest(".term-dropdown");
    if (!dropdown) {
      document.querySelectorAll(".term-dropdown[open]").forEach((openItem) => {
        openItem.removeAttribute("open");
      });
    }
  });

  elements.downloadBtn.addEventListener("click", downloadCsv);
}

setDefaults();
bindEvents();
