"use strict";

const form = document.getElementById("windowEstimatorForm");

const windowQuantityInput = document.getElementById("windowQuantity");
const decreaseWindowQuantityButton = document.getElementById(
  "decreaseWindowQuantity"
);
const increaseWindowQuantityButton = document.getElementById(
  "increaseWindowQuantity"
);

const printEstimateButton = document.getElementById("printEstimateButton");
const resetEstimatorButton = document.getElementById("resetEstimatorButton");

const resetModal = document.getElementById("resetModal");
const confirmResetButton = document.getElementById("confirmResetButton");
const modalCloseButtons = document.querySelectorAll("[data-close-modal]");

const outputElements = {
  recommendedEstimate: document.getElementById("recommendedEstimate"),
  lowEstimate: document.getElementById("lowEstimate"),
  highEstimate: document.getElementById("highEstimate"),

  summaryWindowCount: document.getElementById("summaryWindowCount"),
  summaryFrameMaterial: document.getElementById("summaryFrameMaterial"),
  summaryGlassPackage: document.getElementById("summaryGlassPackage"),
  summaryInstallationMethod: document.getElementById(
    "summaryInstallationMethod"
  ),

  materialCost: document.getElementById("materialCost"),
  laborCost: document.getElementById("laborCost"),
  removalCost: document.getElementById("removalCost"),
  glassUpgradeCost: document.getElementById("glassUpgradeCost"),
  optionalUpgradeCost: document.getElementById("optionalUpgradeCost"),
  adjustmentCost: document.getElementById("adjustmentCost"),
  breakdownTotal: document.getElementById("breakdownTotal"),

  paymentSummaryDescription: document.getElementById(
    "paymentSummaryDescription"
  ),
  paymentPrimaryLabel: document.getElementById("paymentPrimaryLabel"),
  paymentPrimaryValue: document.getElementById("paymentPrimaryValue"),
  paymentSecondaryLabel: document.getElementById("paymentSecondaryLabel"),
  paymentSecondaryValue: document.getElementById("paymentSecondaryValue"),

  estimatedCrew: document.getElementById("estimatedCrew"),
  installationDays: document.getElementById("installationDays"),
  planningTimeline: document.getElementById("planningTimeline"),

  recommendationsList: document.getElementById("recommendationsList")
};

const printElements = {
  estimateDate: document.getElementById("printEstimateDate"),
  propertyType: document.getElementById("printPropertyType"),
  windowQuantity: document.getElementById("printWindowQuantity"),
  windowStyle: document.getElementById("printWindowStyle"),
  frameMaterial: document.getElementById("printFrameMaterial"),
  glassPackage: document.getElementById("printGlassPackage"),
  installationMethod: document.getElementById("printInstallationMethod"),

  recommendedEstimate: document.getElementById("printRecommendedEstimate"),
  estimateRange: document.getElementById("printEstimateRange"),

  materialCost: document.getElementById("printMaterialCost"),
  laborCost: document.getElementById("printLaborCost"),
  removalCost: document.getElementById("printRemovalCost"),
  glassUpgradeCost: document.getElementById("printGlassUpgradeCost"),
  optionalUpgradeCost: document.getElementById("printOptionalUpgradeCost"),
  adjustmentCost: document.getElementById("printAdjustmentCost"),
  breakdownTotal: document.getElementById("printBreakdownTotal"),

  estimatedCrew: document.getElementById("printEstimatedCrew"),
  installationDays: document.getElementById("printInstallationDays"),
  planningTimeline: document.getElementById("printPlanningTimeline"),

  paymentPrimaryLabel: document.getElementById(
    "printPaymentPrimaryLabel"
  ),
  paymentPrimaryValue: document.getElementById(
    "printPaymentPrimaryValue"
  ),
  paymentSecondaryLabel: document.getElementById(
    "printPaymentSecondaryLabel"
  ),
  paymentSecondaryValue: document.getElementById(
    "printPaymentSecondaryValue"
  ),

  recommendationsList: document.getElementById(
    "printRecommendationsList"
  )
};

const pricing = {
  windowStyles: {
    "single-hung": 430,
    "double-hung": 560,
    casement: 680,
    sliding: 590,
    picture: 520,
    "bay-bow": 2450
  },

  sizeMultipliers: {
    standard: 1,
    large: 1.22,
    oversized: 1.55,
    custom: 1.38
  },

  frameMultipliers: {
    vinyl: 1,
    aluminum: 1.08,
    composite: 1.24,
    fiberglass: 1.34,
    wood: 1.52,
    "wood-clad": 1.68
  },

  glassPackages: {
    standard: {
      perWindow: 0,
      label: "Standard Efficiency"
    },
    enhanced: {
      perWindow: 120,
      label: "Enhanced Efficiency"
    },
    premium: {
      perWindow: 295,
      label: "Premium Efficiency"
    }
  },

  glassUpgrades: {
    privacy: 95,
    tempered: 135,
    "sound-control": 210,
    impact: 390
  },

  installationMethods: {
    insert: {
      laborPerWindow: 270,
      label: "Insert Installation"
    },
    "full-frame": {
      laborPerWindow: 480,
      label: "Full-Frame Installation"
    },
    unsure: {
      laborPerWindow: 365,
      label: "Planning Allowance"
    }
  },

  removalConditions: {
    standard: 0,
    difficult: 95,
    storm: 75,
    metal: 125
  },

  accessLevels: {
    easy: 0,
    mixed: 65,
    upper: 115,
    difficult: 185
  },

  installationServices: {
    disposal: 60,
    "rot-repair": 165
  },

  upgrades: {
    "exterior-trim": 145,
    "interior-trim": 185,
    screens: 55,
    grids: 80,
    "premium-color": 130,
    hardware: 70
  },

  warrantyOptions: {
    standard: 0,
    extended: 360,
    premium: 760
  },

  propertyTypeMultipliers: {
    "single-family": 1,
    townhouse: 1.04,
    condominium: 1.07,
    "multi-unit": 1.12,
    rental: 1.02
  },

  storyAdjustments: {
    "1": 0,
    "2": 0.035,
    "3": 0.075,
    "4": 0.12
  },

  homeAgeAdjustments: {
    newer: 0,
    modern: 0.015,
    older: 0.05,
    historic: 0.095
  },

  marketMultipliers: {
    economy: 0.9,
    average: 1,
    metro: 1.14,
    premium: 1.28
  },

  timingMultipliers: {
    flexible: 0.97,
    standard: 1,
    priority: 1.08,
    urgent: 1.17
  },

  financeRates: {
    "finance-36": {
      months: 36,
      annualRate: 0.079
    },
    "finance-60": {
      months: 60,
      annualRate: 0.089
    },
    "finance-84": {
      months: 84,
      annualRate: 0.099
    }
  }
};

const labels = {
  propertyTypes: {
    "single-family": "Single-Family Home",
    townhouse: "Townhouse",
    condominium: "Condominium",
    "multi-unit": "Multi-Unit Residence",
    rental: "Rental Property"
  },

  windowStyles: {
    "single-hung": "Single-Hung",
    "double-hung": "Double-Hung",
    casement: "Casement",
    sliding: "Sliding",
    picture: "Picture",
    "bay-bow": "Bay or Bow"
  },

  frameMaterials: {
    vinyl: "Vinyl",
    aluminum: "Aluminum",
    composite: "Composite",
    fiberglass: "Fiberglass",
    wood: "Wood",
    "wood-clad": "Wood-Clad"
  },

  windowSizes: {
    standard: "Standard Size",
    large: "Large",
    oversized: "Oversized",
    custom: "Custom"
  }
};

const defaultFormValues = {
  propertyType: "single-family",
  homeStories: "1",
  homeAge: "modern",
  marketRegion: "average",
  installationTiming: "standard",
  replacementReason: "efficiency",
  windowQuantity: 8,
  windowStyle: "double-hung",
  windowSize: "standard",
  frameMaterial: "vinyl",
  glassPackage: "enhanced",
  installationMethod: "insert",
  removalCondition: "standard",
  accessLevel: "easy",
  warrantyOption: "standard",
  paymentPreference: "cash"
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function clampNumber(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function getRadioValue(name) {
  const selected = form.querySelector(`input[name="${name}"]:checked`);
  return selected ? selected.value : "";
}

function getCheckedValues(name) {
  return Array.from(
    form.querySelectorAll(`input[name="${name}"]:checked`)
  ).map((input) => input.value);
}

function getSelectValue(id) {
  const element = document.getElementById(id);
  return element ? element.value : "";
}

function getWindowQuantity() {
  const parsedValue = Number.parseInt(windowQuantityInput.value, 10);
  const safeValue = Number.isFinite(parsedValue) ? parsedValue : 1;
  const quantity = clampNumber(safeValue, 1, 50);

  windowQuantityInput.value = quantity;

  return quantity;
}

function calculateMaterialCost(state) {
  const baseStyleCost = pricing.windowStyles[state.windowStyle];
  const sizeMultiplier = pricing.sizeMultipliers[state.windowSize];
  const frameMultiplier = pricing.frameMultipliers[state.frameMaterial];

  return (
    baseStyleCost *
    sizeMultiplier *
    frameMultiplier *
    state.windowQuantity
  );
}

function calculateGlassUpgradeCost(state) {
  let total =
    pricing.glassPackages[state.glassPackage].perWindow *
    state.windowQuantity;

  state.glassUpgrades.forEach((upgrade) => {
    total +=
      (pricing.glassUpgrades[upgrade] || 0) * state.windowQuantity;
  });

  return total;
}

function calculateLaborCost(state) {
  const baseLabor =
    pricing.installationMethods[state.installationMethod].laborPerWindow *
    state.windowQuantity;

  const storyAdjustment =
    baseLabor * pricing.storyAdjustments[state.homeStories];

  const accessAdjustment =
    pricing.accessLevels[state.accessLevel] * state.windowQuantity;

  return baseLabor + storyAdjustment + accessAdjustment;
}

function calculateRemovalCost(state) {
  let total =
    pricing.removalConditions[state.removalCondition] *
    state.windowQuantity;

  state.installationServices.forEach((service) => {
    total +=
      (pricing.installationServices[service] || 0) *
      state.windowQuantity;
  });

  return total;
}

function calculateOptionalUpgradeCost(state) {
  let total = 0;

  state.upgrades.forEach((upgrade) => {
    const perWindowCost = pricing.upgrades[upgrade] || 0;

    if (
      upgrade === "screens" &&
      (state.windowStyle === "picture" ||
        state.windowStyle === "bay-bow")
    ) {
      return;
    }

    total += perWindowCost * state.windowQuantity;
  });

  total += pricing.warrantyOptions[state.warrantyOption];

  return total;
}

function calculateAdjustmentCost(state, subtotalBeforeAdjustments) {
  const propertyMultiplier =
    pricing.propertyTypeMultipliers[state.propertyType];

  const homeAgeAdjustment =
    pricing.homeAgeAdjustments[state.homeAge];

  const marketMultiplier =
    pricing.marketMultipliers[state.marketRegion];

  const timingMultiplier =
    pricing.timingMultipliers[state.installationTiming];

  const combinedMultiplier =
    propertyMultiplier *
    (1 + homeAgeAdjustment) *
    marketMultiplier *
    timingMultiplier;

  const adjustedTotal = subtotalBeforeAdjustments * combinedMultiplier;

  return adjustedTotal - subtotalBeforeAdjustments;
}

function calculateEstimateRange(total, state) {
  let lowFactor = 0.88;
  let highFactor = 1.14;

  if (
    state.installationMethod === "unsure" ||
    state.windowSize === "custom"
  ) {
    lowFactor = 0.84;
    highFactor = 1.2;
  }

  if (
    state.windowStyle === "bay-bow" ||
    state.accessLevel === "difficult"
  ) {
    lowFactor = 0.82;
    highFactor = 1.24;
  }

  return {
    low: total * lowFactor,
    high: total * highFactor
  };
}

function calculatePaymentSummary(total, paymentPreference) {
  if (paymentPreference === "cash") {
    const deposit = total * 0.3;
    const remainingBalance = total - deposit;

    return {
      description: "Typical contractor deposit structure",
      primaryLabel: "Estimated Deposit",
      primaryValue: deposit,
      secondaryLabel: "Remaining Balance",
      secondaryValue: remainingBalance
    };
  }

  const financeOption = pricing.financeRates[paymentPreference];

  if (!financeOption) {
    return {
      description: "Illustrative payment estimate",
      primaryLabel: "Estimated Deposit",
      primaryValue: total * 0.3,
      secondaryLabel: "Remaining Balance",
      secondaryValue: total * 0.7
    };
  }

  const deposit = total * 0.1;
  const financedAmount = total - deposit;
  const monthlyRate = financeOption.annualRate / 12;
  const months = financeOption.months;

  const monthlyPayment =
    financedAmount *
    ((monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1));

  return {
    description: `Illustrative ${months}-month financing estimate`,
    primaryLabel: "Estimated Down Payment",
    primaryValue: deposit,
    secondaryLabel: "Estimated Monthly Payment",
    secondaryValue: monthlyPayment
  };
}

function calculateTimeline(state) {
  let complexityScore = 0;

  complexityScore += state.windowQuantity;

  if (state.installationMethod === "full-frame") {
    complexityScore += state.windowQuantity * 0.9;
  } else if (state.installationMethod === "unsure") {
    complexityScore += state.windowQuantity * 0.45;
  }

  if (state.windowStyle === "bay-bow") {
    complexityScore += state.windowQuantity * 3;
  }

  if (
    state.windowSize === "oversized" ||
    state.windowSize === "custom"
  ) {
    complexityScore += state.windowQuantity * 0.7;
  }

  if (
    state.accessLevel === "upper" ||
    state.accessLevel === "difficult"
  ) {
    complexityScore += state.windowQuantity * 0.55;
  }

  if (state.homeStories === "3" || state.homeStories === "4") {
    complexityScore += state.windowQuantity * 0.4;
  }

  let crew = "2 Installers";
  let installationDays = "1 Day";

  if (complexityScore > 10 && complexityScore <= 20) {
    crew = "2–3 Installers";
    installationDays = "1–2 Days";
  } else if (complexityScore > 20 && complexityScore <= 35) {
    crew = "3 Installers";
    installationDays = "2–3 Days";
  } else if (complexityScore > 35 && complexityScore <= 55) {
    crew = "3–4 Installers";
    installationDays = "3–4 Days";
  } else if (complexityScore > 55) {
    crew = "4 Installers";
    installationDays = "4–6 Days";
  }

  let planningTimeline = "4–8 Weeks";

  if (
    state.windowSize === "custom" ||
    state.windowStyle === "bay-bow"
  ) {
    planningTimeline = "6–10 Weeks";
  }

  if (state.installationTiming === "priority") {
    planningTimeline = "3–6 Weeks";
  }

  if (state.installationTiming === "urgent") {
    planningTimeline = "2–5 Weeks";
  }

  if (
    state.installationTiming === "flexible" &&
    state.windowSize !== "custom" &&
    state.windowStyle !== "bay-bow"
  ) {
    planningTimeline = "5–9 Weeks";
  }

  return {
    crew,
    installationDays,
    planningTimeline
  };
}

function buildRecommendations(state) {
  const recommendations = [];

  if (state.glassPackage === "standard") {
    recommendations.push(
      "Consider upgrading to Low-E glass with argon gas for improved year-round comfort and energy performance."
    );
  }

  if (state.glassPackage === "enhanced") {
    recommendations.push(
      "Enhanced Low-E glass offers a strong balance of comfort, efficiency, and overall value."
    );
  }

  if (state.glassPackage === "premium") {
    recommendations.push(
      "Triple-pane glass is most beneficial in colder climates, noisy areas, or homes with demanding comfort goals."
    );
  }

  if (
    state.replacementReason === "noise" &&
    !state.glassUpgrades.includes("sound-control")
  ) {
    recommendations.push(
      "Add sound-control glass to better address traffic, neighborhood, or street noise."
    );
  }

  if (
    state.replacementReason === "efficiency" &&
    state.glassPackage === "standard"
  ) {
    recommendations.push(
      "For energy-efficiency goals, the enhanced glass package is usually a better long-term choice than standard double-pane glass."
    );
  }

  if (
    state.installationMethod === "insert" &&
    (state.homeAge === "older" || state.homeAge === "historic")
  ) {
    recommendations.push(
      "Because the home is older, have the existing frames inspected carefully before confirming insert installation."
    );
  }

  if (state.installationMethod === "full-frame") {
    recommendations.push(
      "Full-frame installation is appropriate when frames show rot, water damage, poor flashing, or structural deterioration."
    );
  }

  if (state.installationMethod === "unsure") {
    recommendations.push(
      "Schedule an on-site frame inspection before ordering windows so the correct installation method can be confirmed."
    );
  }

  if (
    state.accessLevel === "upper" ||
    state.accessLevel === "difficult"
  ) {
    recommendations.push(
      "Upper-floor or difficult-access windows may require additional setup, ladder work, scaffolding, or crew time."
    );
  }

  if (
    state.windowSize === "custom" ||
    state.windowSize === "oversized"
  ) {
    recommendations.push(
      "Custom and oversized openings should be professionally measured before any products are ordered."
    );
  }

  if (
    state.windowStyle === "picture" &&
    state.upgrades.includes("screens")
  ) {
    recommendations.push(
      "Picture windows are fixed and normally do not require insect screens, so screen pricing has been excluded."
    );
  }

  if (state.windowStyle === "bay-bow") {
    recommendations.push(
      "Bay and bow windows often require structural support, custom flashing, and additional interior finishing."
    );
  }

  if (
    state.glassUpgrades.includes("impact")
  ) {
    recommendations.push(
      "Impact-resistant glass may be valuable in storm-prone regions or where added security is a priority."
    );
  }

  if (
    state.glassUpgrades.includes("privacy")
  ) {
    recommendations.push(
      "Privacy glass is most useful in bathrooms, entry areas, and rooms facing nearby neighboring properties."
    );
  }

  if (
    state.homeAge === "historic"
  ) {
    recommendations.push(
      "Older homes may require lead-safe work practices, trim repairs, or special attention to original openings."
    );
  }

  if (
    state.installationTiming === "flexible"
  ) {
    recommendations.push(
      "Flexible scheduling may make it easier to secure preferred installation dates and avoid premium rush pricing."
    );
  }

  recommendations.push(
    "Professional measurements should be completed before final product ordering."
  );

  return recommendations.slice(0, 4);
}

function collectState() {
  return {
    propertyType: getSelectValue("propertyType"),
    homeStories: getSelectValue("homeStories"),
    homeAge: getSelectValue("homeAge"),
    marketRegion: getSelectValue("marketRegion"),
    installationTiming: getSelectValue("installationTiming"),
    replacementReason: getSelectValue("replacementReason"),

    windowQuantity: getWindowQuantity(),
    windowStyle: getRadioValue("windowStyle"),
    windowSize: getSelectValue("windowSize"),
    frameMaterial: getSelectValue("frameMaterial"),

    glassPackage: getRadioValue("glassPackage"),
    glassUpgrades: getCheckedValues("glassUpgrades"),

    installationMethod: getRadioValue("installationMethod"),
    removalCondition: getSelectValue("removalCondition"),
    accessLevel: getSelectValue("accessLevel"),
    installationServices: getCheckedValues(
      "installationServices"
    ),

    upgrades: getCheckedValues("upgrades"),
    warrantyOption: getSelectValue("warrantyOption"),
    paymentPreference: getSelectValue("paymentPreference")
  };
}

function calculateEstimate() {
  const state = collectState();

  const materialCost = calculateMaterialCost(state);
  const glassUpgradeCost = calculateGlassUpgradeCost(state);
  const laborCost = calculateLaborCost(state);
  const removalCost = calculateRemovalCost(state);
  const optionalUpgradeCost = calculateOptionalUpgradeCost(state);

  const subtotalBeforeAdjustments =
    materialCost +
    glassUpgradeCost +
    laborCost +
    removalCost +
    optionalUpgradeCost;

  const adjustmentCost = calculateAdjustmentCost(
    state,
    subtotalBeforeAdjustments
  );

  const total = Math.max(
    subtotalBeforeAdjustments + adjustmentCost,
    0
  );

  const range = calculateEstimateRange(total, state);
  const paymentSummary = calculatePaymentSummary(
    total,
    state.paymentPreference
  );
  const timeline = calculateTimeline(state);
  const recommendations = buildRecommendations(state);

  return {
    state,
    materialCost,
    glassUpgradeCost,
    laborCost,
    removalCost,
    optionalUpgradeCost,
    adjustmentCost,
    total,
    range,
    paymentSummary,
    timeline,
    recommendations
  };
}

function renderRecommendations(container, recommendations) {
  container.innerHTML = "";

  recommendations.forEach((recommendation) => {
    const listItem = document.createElement("li");
    listItem.textContent = recommendation;
    container.appendChild(listItem);
  });
}

function updateSelectionCardText() {
  const packageCards = document.querySelectorAll(".package-card");

  packageCards.forEach((card) => {
    const input = card.querySelector('input[type="radio"]');
    const selectText = card.querySelector(".package-select-text");

    if (!input || !selectText) {
      return;
    }

    selectText.textContent = input.checked
      ? "Selected"
      : "Select Package";
  });
}

function updateMainEstimateDisplay(data) {
  const { state } = data;

  outputElements.recommendedEstimate.textContent = formatCurrency(
    data.total
  );
  outputElements.lowEstimate.textContent = formatCurrency(
    data.range.low
  );
  outputElements.highEstimate.textContent = formatCurrency(
    data.range.high
  );

  outputElements.summaryWindowCount.textContent =
    `${state.windowQuantity} ${labels.windowStyles[state.windowStyle]}`;

  outputElements.summaryFrameMaterial.textContent =
    labels.frameMaterials[state.frameMaterial];

  outputElements.summaryGlassPackage.textContent =
    pricing.glassPackages[state.glassPackage].label;

  outputElements.summaryInstallationMethod.textContent =
    pricing.installationMethods[state.installationMethod].label;

  outputElements.materialCost.textContent = formatCurrency(
    data.materialCost
  );
  outputElements.laborCost.textContent = formatCurrency(
    data.laborCost
  );
  outputElements.removalCost.textContent = formatCurrency(
    data.removalCost
  );
  outputElements.glassUpgradeCost.textContent = formatCurrency(
    data.glassUpgradeCost
  );
  outputElements.optionalUpgradeCost.textContent = formatCurrency(
    data.optionalUpgradeCost
  );
  outputElements.adjustmentCost.textContent = formatCurrency(
    data.adjustmentCost
  );
  outputElements.breakdownTotal.textContent = formatCurrency(
    data.total
  );

  outputElements.paymentSummaryDescription.textContent =
    data.paymentSummary.description;
  outputElements.paymentPrimaryLabel.textContent =
    data.paymentSummary.primaryLabel;
  outputElements.paymentPrimaryValue.textContent = formatCurrency(
    data.paymentSummary.primaryValue
  );
  outputElements.paymentSecondaryLabel.textContent =
    data.paymentSummary.secondaryLabel;
  outputElements.paymentSecondaryValue.textContent =
    formatCurrency(data.paymentSummary.secondaryValue);

  outputElements.estimatedCrew.textContent = data.timeline.crew;
  outputElements.installationDays.textContent =
    data.timeline.installationDays;
  outputElements.planningTimeline.textContent =
    data.timeline.planningTimeline;

  renderRecommendations(
    outputElements.recommendationsList,
    data.recommendations
  );
}

function updatePrintEstimate(data) {
  const { state } = data;

  const currentDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date());

  printElements.estimateDate.textContent = currentDate;

  printElements.propertyType.textContent =
    labels.propertyTypes[state.propertyType];
  printElements.windowQuantity.textContent = state.windowQuantity;
  printElements.windowStyle.textContent =
    labels.windowStyles[state.windowStyle];
  printElements.frameMaterial.textContent =
    labels.frameMaterials[state.frameMaterial];
  printElements.glassPackage.textContent =
    pricing.glassPackages[state.glassPackage].label;
  printElements.installationMethod.textContent =
    pricing.installationMethods[state.installationMethod].label;

  printElements.recommendedEstimate.textContent = formatCurrency(
    data.total
  );
  printElements.estimateRange.textContent =
    `${formatCurrency(data.range.low)}–${formatCurrency(
      data.range.high
    )}`;

  printElements.materialCost.textContent = formatCurrency(
    data.materialCost
  );
  printElements.laborCost.textContent = formatCurrency(
    data.laborCost
  );
  printElements.removalCost.textContent = formatCurrency(
    data.removalCost
  );
  printElements.glassUpgradeCost.textContent = formatCurrency(
    data.glassUpgradeCost
  );
  printElements.optionalUpgradeCost.textContent = formatCurrency(
    data.optionalUpgradeCost
  );
  printElements.adjustmentCost.textContent = formatCurrency(
    data.adjustmentCost
  );
  printElements.breakdownTotal.textContent = formatCurrency(
    data.total
  );

  printElements.estimatedCrew.textContent = data.timeline.crew;
  printElements.installationDays.textContent =
    data.timeline.installationDays;
  printElements.planningTimeline.textContent =
    data.timeline.planningTimeline;

  printElements.paymentPrimaryLabel.textContent =
    data.paymentSummary.primaryLabel;
  printElements.paymentPrimaryValue.textContent = formatCurrency(
    data.paymentSummary.primaryValue
  );
  printElements.paymentSecondaryLabel.textContent =
    data.paymentSummary.secondaryLabel;
  printElements.paymentSecondaryValue.textContent =
    formatCurrency(data.paymentSummary.secondaryValue);

  renderRecommendations(
    printElements.recommendationsList,
    data.recommendations
  );
}

function updateEstimator() {
  const data = calculateEstimate();

  updateSelectionCardText();
  updateMainEstimateDisplay(data);
  updatePrintEstimate(data);
}

function changeWindowQuantity(amount) {
  const currentQuantity = getWindowQuantity();
  const updatedQuantity = clampNumber(
    currentQuantity + amount,
    1,
    50
  );

  windowQuantityInput.value = updatedQuantity;
  updateEstimator();
}

function openResetModal() {
  resetModal.classList.add("is-open");
  resetModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  confirmResetButton.focus();
}

function closeResetModal() {
  resetModal.classList.remove("is-open");
  resetModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setRadioValue(name, value) {
  const radio = form.querySelector(
    `input[name="${name}"][value="${value}"]`
  );

  if (radio) {
    radio.checked = true;
  }
}

function setSelectValue(id, value) {
  const select = document.getElementById(id);

  if (select) {
    select.value = value;
  }
}

function setCheckboxValue(id, checked) {
  const checkbox = document.getElementById(id);

  if (checkbox) {
    checkbox.checked = checked;
  }
}

function resetEstimator() {
  form.reset();

  setSelectValue("propertyType", defaultFormValues.propertyType);
  setSelectValue("homeStories", defaultFormValues.homeStories);
  setSelectValue("homeAge", defaultFormValues.homeAge);
  setSelectValue("marketRegion", defaultFormValues.marketRegion);
  setSelectValue(
    "installationTiming",
    defaultFormValues.installationTiming
  );
  setSelectValue(
    "replacementReason",
    defaultFormValues.replacementReason
  );
  setSelectValue("windowSize", defaultFormValues.windowSize);
  setSelectValue("frameMaterial", defaultFormValues.frameMaterial);
  setSelectValue(
    "removalCondition",
    defaultFormValues.removalCondition
  );
  setSelectValue("accessLevel", defaultFormValues.accessLevel);
  setSelectValue(
    "warrantyOption",
    defaultFormValues.warrantyOption
  );
  setSelectValue(
    "paymentPreference",
    defaultFormValues.paymentPreference
  );

  setRadioValue("windowStyle", defaultFormValues.windowStyle);
  setRadioValue("glassPackage", defaultFormValues.glassPackage);
  setRadioValue(
    "installationMethod",
    defaultFormValues.installationMethod
  );

  windowQuantityInput.value = defaultFormValues.windowQuantity;

  setCheckboxValue("privacyGlass", false);
  setCheckboxValue("temperedGlass", false);
  setCheckboxValue("soundControlGlass", false);
  setCheckboxValue("impactGlass", false);

  setCheckboxValue("removalDisposal", true);
  setCheckboxValue("minorRotRepair", false);

  setCheckboxValue("exteriorTrim", false);
  setCheckboxValue("interiorTrim", false);
  setCheckboxValue("windowScreens", true);
  setCheckboxValue("decorativeGrids", false);
  setCheckboxValue("premiumColor", false);
  setCheckboxValue("premiumHardware", false);

  closeResetModal();
  updateEstimator();

  window.scrollTo({
    top: document.querySelector(".estimator-section").offsetTop - 20,
    behavior: "smooth"
  });
}

function printEstimate() {
  updateEstimator();
  window.print();
}

function handleFormInteraction(event) {
  const target = event.target;

  if (
    target.matches("input, select") ||
    target.closest("label")
  ) {
    updateEstimator();
  }
}

form.addEventListener("input", handleFormInteraction);
form.addEventListener("change", handleFormInteraction);

decreaseWindowQuantityButton.addEventListener("click", () => {
  changeWindowQuantity(-1);
});

increaseWindowQuantityButton.addEventListener("click", () => {
  changeWindowQuantity(1);
});

windowQuantityInput.addEventListener("blur", () => {
  windowQuantityInput.value = getWindowQuantity();
  updateEstimator();
});

windowQuantityInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    changeWindowQuantity(1);
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    changeWindowQuantity(-1);
  }
});

printEstimateButton.addEventListener("click", printEstimate);

resetEstimatorButton.addEventListener("click", openResetModal);

confirmResetButton.addEventListener("click", resetEstimator);

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeResetModal);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    resetModal.classList.contains("is-open")
  ) {
    closeResetModal();
  }
});

window.addEventListener("beforeprint", () => {
  updatePrintEstimate(calculateEstimate());
});

updateEstimator();