const STORAGE_KEY = "berich-game-v1";

const businesses = [
  { id: "lemonade", name: "Lemonade Stand", icon: "☼", cost: 5_000, income: 125 },
  { id: "coffee", name: "Corner Coffee", icon: "☕", cost: 25_000, income: 700 },
  { id: "delivery", name: "Delivery Fleet", icon: "↗", cost: 125_000, income: 4_000 },
  { id: "solar", name: "Solar Company", icon: "✳", cost: 600_000, income: 20_000 },
];
const MAX_BUSINESS_UPGRADE_LEVEL = 20;
const MAX_TEAM_TRAINING_LEVEL = 10;
const RISKY_DEAL_TIMEOUT_MS = 30_000;
const RISKY_DEAL_SYMBOLS = ["◆", "●", "▲", "✦"];
const gameDifficulties = {
  easy: {
    name: "Easy",
    startingCash: 1_000,
    clickMultiplier: 1.5,
    costMultiplier: 0.8,
    incomeMultiplier: 1.3,
    performanceBonus: 8,
    stockVolatilityMultiplier: 0.85,
    description: "Start with $1,000. Earn more per tap and from businesses, with lower costs.",
  },
  medium: {
    name: "Medium",
    startingCash: 0,
    clickMultiplier: 1,
    costMultiplier: 1,
    incomeMultiplier: 1,
    performanceBonus: 0,
    stockVolatilityMultiplier: 1,
    description: "The standard balance: steady progress with normal costs and market swings.",
  },
  hard: {
    name: "Hard",
    startingCash: 0,
    clickMultiplier: 0.65,
    costMultiplier: 1.25,
    incomeMultiplier: 0.72,
    performanceBonus: -10,
    stockVolatilityMultiplier: 1.3,
    description: "Smaller tap rewards, higher costs, lower business income, and wilder stocks.",
  },
};
const riskyDealDifficulties = {
  easy: { name: "Easy", sequenceOffset: -1, payoutMultiplier: 0.75, description: "Shorter pattern · smaller payout" },
  normal: { name: "Normal", sequenceOffset: 0, payoutMultiplier: 1, description: "Standard pattern and payout" },
  hard: { name: "Hard", sequenceOffset: 1, payoutMultiplier: 1.4, description: "Longer pattern · bigger payout" },
};
const riskyDealTypes = {
  cargo: { name: "Mystery cargo", stakeRate: 0.12, payoutMultiplier: 2, sequenceLength: 3 },
  car: { name: "Unverified car", stakeRate: 0.2, payoutMultiplier: 2.5, sequenceLength: 4 },
};

const shopStyles = [
  { id: "classic", name: "Lemon Classic", color: "classic", cost: 0 },
  { id: "garden", name: "Garden Party", color: "garden", cost: 1_000 },
  { id: "sunset", name: "Summer Sunset", color: "sunset", cost: 3_000 },
  { id: "berry", name: "Berry Bright", color: "berry", cost: 8_000 },
];

const workPlans = {
  lemonade: {
    scene: "lemonade",
    supplyStation: "LEMON CRATE",
    supplyDetail: "Fresh fruit",
    prepStation: "JUICER",
    prepDetail: "Freshly squeezed",
    customerStation: "CUSTOMER",
    supplyIcon: "🍋",
    prepIcon: "🥤",
    customerNames: ["Mia", "Noah", "Ava", "Leo"],
    orders: ["Classic lemonade", "Extra-cold lemonade", "Lemonade to go", "Fresh lemon fizz"],
    supplyAction: "Pick lemons",
    prepAction: "Squeeze fresh lemons",
    serveAction: "Serve the lemonade",
    reward: 100,
    prepSeconds: 2.4,
  },
  coffee: {
    scene: "coffee",
    supplyStation: "BEAN BARREL",
    supplyDetail: "Fresh roasted beans",
    prepStation: "ESPRESSO BAR",
    prepDetail: "Grind and brew",
    customerStation: "PICKUP",
    supplyIcon: "🫘",
    prepIcon: "☕",
    customerNames: ["Emma", "Oliver", "Sofia", "Ethan"],
    orders: ["Oat milk latte", "Double espresso", "Vanilla cappuccino", "Iced mocha"],
    supplyAction: "Get coffee beans",
    prepAction: "Brew the coffee",
    serveAction: "Serve the coffee",
    reward: 180,
    prepSeconds: 2.8,
  },
  delivery: {
    scene: "delivery",
    supplyStation: "DISPATCH",
    supplyDetail: "Next parcel",
    prepStation: "DELIVERY VAN",
    prepDetail: "Load the parcel",
    customerStation: "CUSTOMER",
    supplyIcon: "📦",
    prepIcon: "🚐",
    customerNames: ["Lucas", "Amira", "Jack", "Lily"],
    orders: ["Small parcel", "Care package", "Express delivery", "Book delivery"],
    supplyAction: "Collect the parcel",
    prepAction: "Load the delivery van",
    serveAction: "Deliver the parcel",
    reward: 240,
    prepSeconds: 1.8,
  },
  solar: {
    scene: "solar",
    supplyStation: "TOOL SHED",
    supplyDetail: "Maintenance kit",
    prepStation: "SOLAR ARRAY",
    prepDetail: "Clean and inspect",
    customerStation: "CLIENT",
    supplyIcon: "🧰",
    prepIcon: "☀️",
    customerNames: ["Grace", "Mateo", "Zoe", "Arjun"],
    orders: ["Panel inspection", "Home energy check", "Battery service", "Solar tune-up"],
    supplyAction: "Get a service kit",
    prepAction: "Maintain the solar array",
    serveAction: "Finish the client visit",
    reward: 320,
    prepSeconds: 3.2,
  },
};

const stocks = [
  { id: "sprout", name: "Apple Inc.", symbol: "AAPL", logo: "A", tone: "", startPrice: 230, volatility: 0.045 },
  { id: "orbit", name: "Tesla, Inc.", symbol: "TSLA", logo: "T", tone: "blue", startPrice: 350, volatility: 0.065 },
  { id: "lumen", name: "Microsoft Corp.", symbol: "MSFT", logo: "M", tone: "purple", startPrice: 420, volatility: 0.055 },
  { id: "nvidia", name: "NVIDIA Corp.", symbol: "NVDA", logo: "N", tone: "teal", startPrice: 180, volatility: 0.07 },
  { id: "amazon", name: "Amazon.com, Inc.", symbol: "AMZN", logo: "A", tone: "orange", startPrice: 225, volatility: 0.05 },
  { id: "alphabet", name: "Alphabet Inc.", symbol: "GOOGL", logo: "G", tone: "blue", startPrice: 310, volatility: 0.05 },
  { id: "meta", name: "Meta Platforms", symbol: "META", logo: "M", tone: "purple", startPrice: 650, volatility: 0.06 },
  { id: "netflix", name: "Netflix, Inc.", symbol: "NFLX", logo: "N", tone: "red", startPrice: 1_200, volatility: 0.065 },
  { id: "coca-cola", name: "Coca-Cola Co.", symbol: "KO", logo: "C", tone: "red", startPrice: 70, volatility: 0.025 },
  { id: "amd", name: "Advanced Micro Devices", symbol: "AMD", logo: "A", tone: "orange", startPrice: 210, volatility: 0.065 },
];

const statusLevels = [
  { name: "Rookie", threshold: 0 },
  { name: "Side Hustler", threshold: 1_000 },
  { name: "Builder", threshold: 10_000 },
  { name: "Business Owner", threshold: 50_000 },
  { name: "Investor", threshold: 250_000 },
  { name: "Tycoon", threshold: 1_000_000 },
];

function freshState() {
  return {
    cash: 0,
    peakCash: 0,
    gameDifficulty: "medium",
    difficultyChosen: false,
    clickLevel: 0,
    ownedBusinesses: Object.fromEntries(businesses.map(({ id }) => [id, 0])),
    businessUpgrades: Object.fromEntries(businesses.map(({ id }) => [id, { marketing: 0, infrastructure: 0 }])),
    businessStats: Object.fromEntries(businesses.map(({ id }) => [id, { performance: 64, lifetimeNet: 0, lastNet: 0, training: 0 }])),
    openBusinessId: null,
    lemonadeShift: { lemons: 0, juiceProgress: 0, hasPitcher: false, completedOrders: 0 },
    workShifts: Object.fromEntries(businesses.filter(({ id }) => id !== "lemonade").map(({ id }) => [id, { stage: 0, prepProgress: 0, completedOrders: 0 }])),
    riskyDeal: { active: false, kind: null, difficulty: "normal", stake: 0, sequence: [], progress: 0, phase: "idle", cooldownUntil: 0, lastOutcome: "" },
    shopStyle: "classic",
    ownedShopStyles: ["classic"],
    holdings: Object.fromEntries(stocks.map(({ id }) => [id, { shares: 0, costBasis: 0 }])),
    prices: Object.fromEntries(stocks.map(({ id, startPrice }) => [id, startPrice])),
    priceHistory: Object.fromEntries(stocks.map(({ id, startPrice }) => [id, Array(24).fill(startPrice)])),
    changes: Object.fromEntries(stocks.map(({ id }) => [id, 0])),
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return freshState();
    const defaults = freshState();
    const validNumber = (value, fallback) => Number.isFinite(value) && value >= 0 ? value : fallback;
    const savedShift = saved.lemonadeShift || {};
    const oldSqueezeProgress = Math.min(3, Math.floor(validNumber(saved.squeezeProgress, 0)));
    return {
      ...defaults,
      cash: validNumber(saved.cash, defaults.cash),
      peakCash: Math.max(validNumber(saved.peakCash, 0), validNumber(saved.cash, defaults.cash)),
      gameDifficulty: Object.hasOwn(gameDifficulties, saved.gameDifficulty) ? saved.gameDifficulty : "medium",
      difficultyChosen: saved.difficultyChosen === true,
      clickLevel: Math.min(100, Math.floor(validNumber(saved.clickLevel, 0))),
      ownedBusinesses: Object.fromEntries(businesses.map(({ id }) => [id, Math.floor(validNumber(saved.ownedBusinesses?.[id], 0))])),
      businessUpgrades: Object.fromEntries(businesses.map(({ id }) => {
        const upgrades = saved.businessUpgrades?.[id] || {};
        return [id, {
          marketing: Math.min(MAX_BUSINESS_UPGRADE_LEVEL, Math.floor(validNumber(upgrades.marketing, 0))),
          infrastructure: Math.min(MAX_BUSINESS_UPGRADE_LEVEL, Math.floor(validNumber(upgrades.infrastructure, 0))),
        }];
      })),
      businessStats: Object.fromEntries(businesses.map(({ id }) => {
        const stats = saved.businessStats?.[id] || {};
        return [id, {
          performance: Math.min(100, Math.max(0, validNumber(stats.performance, 64))),
          lifetimeNet: Number.isFinite(stats.lifetimeNet) ? stats.lifetimeNet : 0,
          lastNet: Number.isFinite(stats.lastNet) ? stats.lastNet : 0,
          training: Math.min(MAX_TEAM_TRAINING_LEVEL, Math.floor(validNumber(stats.training, 0))),
        }];
      })),
      openBusinessId: businesses.some(({ id }) => id === saved.openBusinessId && saved.ownedBusinesses?.[id] > 0)
        ? saved.openBusinessId
        : null,
      lemonadeShift: {
        lemons: Math.min(3, Math.floor(validNumber(savedShift.lemons, oldSqueezeProgress >= 3 ? 0 : oldSqueezeProgress))),
        juiceProgress: Math.min(1, validNumber(savedShift.juiceProgress, 0)),
        hasPitcher: Boolean(savedShift.hasPitcher) || oldSqueezeProgress >= 3,
        completedOrders: Math.floor(validNumber(savedShift.completedOrders, 0)),
      },
      workShifts: Object.fromEntries(businesses.filter(({ id }) => id !== "lemonade").map(({ id }) => {
        const shift = saved.workShifts?.[id] || {};
        return [id, {
          stage: Math.min(2, Math.floor(validNumber(shift.stage, 0))),
          prepProgress: Math.min(1, validNumber(shift.prepProgress, 0)),
          completedOrders: Math.floor(validNumber(shift.completedOrders, 0)),
        }];
      })),
      riskyDeal: (() => {
        const deal = saved.riskyDeal || {};
        const kind = Object.hasOwn(riskyDealTypes, deal.kind) ? deal.kind : null;
        const difficulty = Object.hasOwn(riskyDealDifficulties, deal.difficulty) ? deal.difficulty : "normal";
        const sequence = Array.isArray(deal.sequence)
          ? deal.sequence.filter((symbol) => RISKY_DEAL_SYMBOLS.includes(symbol)).slice(0, 5)
          : [];
        return {
          active: Boolean(deal.active) && kind !== null && sequence.length === Math.max(2, Math.min(5, riskyDealTypes[kind].sequenceLength + riskyDealDifficulties[difficulty].sequenceOffset)),
          kind,
          difficulty,
          stake: validNumber(deal.stake, 0),
          sequence,
          progress: Math.min(sequence.length, Math.floor(validNumber(deal.progress, 0))),
          phase: deal.phase === "input" && sequence.length ? "input" : "memorize",
          cooldownUntil: Math.floor(validNumber(deal.cooldownUntil, 0)),
          lastOutcome: typeof deal.lastOutcome === "string" ? deal.lastOutcome.slice(0, 120) : "",
        };
      })(),
      shopStyle: shopStyles.some(({ id }) => id === saved.shopStyle) ? saved.shopStyle : "classic",
      ownedShopStyles: Array.isArray(saved.ownedShopStyles)
        ? [...new Set(["classic", ...saved.ownedShopStyles.filter((id) => shopStyles.some((style) => style.id === id))])]
        : ["classic"],
      holdings: Object.fromEntries(stocks.map(({ id }) => {
        const holding = saved.holdings?.[id] || {};
        return [id, {
          shares: Math.floor(validNumber(holding.shares, 0)),
          costBasis: validNumber(holding.costBasis, 0),
        }];
      })),
      prices: Object.fromEntries(stocks.map(({ id, startPrice }) => [id, Math.max(1, validNumber(saved.prices?.[id], startPrice))])),
      priceHistory: Object.fromEntries(stocks.map(({ id, startPrice }) => {
        const price = Math.max(1, validNumber(saved.prices?.[id], startPrice));
        const history = Array.isArray(saved.priceHistory?.[id])
          ? saved.priceHistory[id].slice(-30).map((value) => Math.max(1, validNumber(value, price)))
          : Array(24).fill(price);
        return [id, history.length ? history : Array(24).fill(price)];
      })),
      changes: Object.fromEntries(stocks.map(({ id }) => [id, Number.isFinite(saved.changes?.[id]) ? saved.changes[id] : 0])),
    };
  } catch {
    return freshState();
  }
}

let state = loadState();
let toastTimer;
let businessViews = {};
let shiftPosition = 15;
let shiftDirections = new Set();
let shiftActionHeld = false;
let lastShiftFrame = 0;
let shiftActionTimer;

const money = (amount) => "$" + Math.floor(amount).toLocaleString("en-US");
const signedMoney = (amount) => `${amount < 0 ? "−" : "+"}${money(Math.abs(amount))}`;
const currentGameDifficulty = () => gameDifficulties[state.gameDifficulty] || gameDifficulties.medium;
const businessPurchaseCost = (business) => Math.ceil(business.cost * currentGameDifficulty().costMultiplier);
const clickValue = (level = state.clickLevel) => Math.floor(10 * currentGameDifficulty().clickMultiplier * (1 + level));
const upgradeCost = () => Math.ceil(100 * Math.pow(1.7, state.clickLevel) * currentGameDifficulty().costMultiplier);
const businessUpgradeCost = (business, type) => {
  const level = state.businessUpgrades[business.id][type];
  const initialCost = businessPurchaseCost(business) * (type === "marketing" ? 0.15 : 0.3);
  const growthRate = type === "marketing" ? 1.55 : 1.7;
  return Math.ceil(initialCost * Math.pow(growthRate, level));
};
const businessBaseIncomePerUnit = (business) => {
  const upgrades = state.businessUpgrades[business.id];
  const multiplier = 1 + upgrades.marketing * 0.25 + upgrades.infrastructure * 0.5;
  return Math.round(business.income * multiplier * currentGameDifficulty().incomeMultiplier);
};
const businessNetPerUnit = (business) => {
  const performance = state.businessStats[business.id].performance;
  return Math.round(businessBaseIncomePerUnit(business) * (performance - 40) / 40);
};
const businessIncome = () => businesses.reduce(
  (total, business) => total + (state.ownedBusinesses[business.id] || 0) * businessNetPerUnit(business),
  0,
);
const totalIncome = () => businessIncome();
const teamTrainingCost = (business) => Math.ceil(businessPurchaseCost(business) * 0.12 * Math.pow(1.7, state.businessStats[business.id].training));

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function recordPeakCash() {
  state.peakCash = Math.max(state.peakCash, state.cash);
}

function toast(message) {
  const element = document.getElementById("toast");
  element.textContent = message;
  element.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("visible"), 2000);
}

function getRiskyDealStake(kind) {
  const dealType = riskyDealTypes[kind];
  if (!dealType || state.cash < 1) return 0;
  return Math.min(state.cash, Math.max(100, Math.floor(state.cash * dealType.stakeRate)));
}

function getRiskyDealSequenceLength(kind, difficulty) {
  return Math.max(2, Math.min(
    5,
    riskyDealTypes[kind].sequenceLength + riskyDealDifficulties[difficulty].sequenceOffset,
  ));
}

function getRiskyDealPayoutMultiplier(kind, difficulty) {
  return riskyDealTypes[kind].payoutMultiplier *
    riskyDealDifficulties[difficulty].payoutMultiplier *
    currentGameDifficulty().incomeMultiplier;
}

function chooseGameDifficulty(difficultyId) {
  if (!Object.hasOwn(gameDifficulties, difficultyId) || state.difficultyChosen) return;
  const isNewGame = state.cash === 0 &&
    state.peakCash === 0 &&
    state.clickLevel === 0 &&
    businesses.every(({ id }) => state.ownedBusinesses[id] === 0) &&
    stocks.every(({ id }) => state.holdings[id].shares === 0);

  state.gameDifficulty = difficultyId;
  state.difficultyChosen = true;
  if (isNewGame) state.cash = gameDifficulties[difficultyId].startingCash;
  recordPeakCash();
  save();
  render();
}

function renderRiskDifficultySelector(content) {
  const selector = document.createElement("div");
  selector.className = "risk-difficulty-selector";
  const label = document.createElement("span");
  label.className = "risk-difficulty-label";
  label.textContent = "CHOOSE DIFFICULTY";
  selector.append(label);
  const options = document.createElement("div");
  options.className = "risk-difficulty-options";
  Object.entries(riskyDealDifficulties).forEach(([id, difficulty]) => {
    const button = document.createElement("button");
    const selected = state.riskyDeal.difficulty === id;
    button.className = `risk-difficulty${selected ? " selected" : ""}`;
    button.type = "button";
    button.disabled = selected;
    button.setAttribute("aria-pressed", selected ? "true" : "false");
    button.innerHTML = `<strong>${difficulty.name}</strong><small>${difficulty.description}</small>`;
    button.addEventListener("click", () => {
      state.riskyDeal.difficulty = id;
      save();
      renderRiskyDeal();
    });
    options.append(button);
  });
  selector.append(options);
  content.append(selector);
}

function renderRiskyDeal() {
  const content = document.getElementById("risky-deal-content");
  content.replaceChildren();
  const deal = state.riskyDeal;

  if (deal.active) {
    const type = riskyDealTypes[deal.kind];
    const header = document.createElement("div");
    header.className = "risk-active-heading";
    header.innerHTML = `<span class="risk-pulse"></span><strong>${type.name} · ${riskyDealDifficulties[deal.difficulty].name} · stake ${money(deal.stake)}</strong>`;
    content.append(header);

    if (deal.phase === "memorize") {
      const instruction = document.createElement("p");
      instruction.className = "risk-instruction";
      instruction.textContent = `Memorize this ${deal.sequence.length}-symbol sequence, then start the check:`;
      const sequence = document.createElement("div");
      sequence.className = "risk-sequence";
      sequence.setAttribute("aria-label", `Sequence to memorize: ${deal.sequence.join(" ")}`);
      sequence.textContent = deal.sequence.join("  ");
      const readyButton = document.createElement("button");
      readyButton.className = "risk-button risk-primary";
      readyButton.type = "button";
      readyButton.textContent = "I memorized it";
      readyButton.addEventListener("click", () => {
        state.riskyDeal.phase = "input";
        save();
        renderRiskyDeal();
      });
      content.append(instruction, sequence, readyButton);
    } else {
      const instruction = document.createElement("p");
      instruction.className = "risk-instruction";
      instruction.textContent = `Repeat the pattern · ${deal.progress}/${deal.sequence.length} correct`;
      const options = document.createElement("div");
      options.className = "risk-options";
      RISKY_DEAL_SYMBOLS.forEach((symbol) => {
        const choice = document.createElement("button");
        choice.className = "risk-choice";
        choice.type = "button";
        choice.textContent = symbol;
        choice.setAttribute("aria-label", `Choose ${symbol}`);
        choice.addEventListener("click", () => chooseRiskyDealSymbol(symbol));
        options.append(choice);
      });
      const warning = document.createElement("p");
      warning.className = "risk-warning";
      warning.textContent = "One wrong symbol: lose all cash and wait out a 30-second timeout.";
      content.append(instruction, options, warning);
    }
    return;
  }

  renderRiskDifficultySelector(content);
  const remainingMs = deal.cooldownUntil - Date.now();
  if (remainingMs > 0) {
    const timeout = document.createElement("div");
    timeout.className = "risk-timeout";
    timeout.innerHTML = `<strong>TIMEOUT</strong><span>You were caught. Cash was lost. Wait <b data-risk-countdown>${Math.ceil(remainingMs / 1000)}s</b> before another deal.</span>`;
    content.append(timeout);
  } else {
    const options = document.createElement("div");
    options.className = "risk-deal-options";
    for (const [kind, title, description, symbol] of [
      ["cargo", "Mystery cargo", `${getRiskyDealSequenceLength("cargo", deal.difficulty)}-symbol pattern`, "▰"],
      ["car", "Unverified car", `${getRiskyDealSequenceLength("car", deal.difficulty)}-symbol pattern`, "◇"],
    ]) {
      const stake = getRiskyDealStake(kind);
      const payoutMultiplier = getRiskyDealPayoutMultiplier(kind, deal.difficulty);
      const button = document.createElement("button");
      button.className = "risk-deal-choice";
      button.type = "button";
      button.disabled = state.cash < 100;
      button.innerHTML = `<span class="risk-deal-icon">${symbol}</span><span class="risk-deal-copy"><strong>${title}</strong><small>${description}</small><small>Stake ${money(stake)} · payout ${Number(payoutMultiplier.toFixed(2))}× on success</small></span><span class="risk-deal-arrow">→</span>`;
      button.addEventListener("click", () => startRiskyDeal(kind));
      options.append(button);
    }
    content.append(options);
    if (deal.lastOutcome) {
      const outcome = document.createElement("p");
      outcome.className = "risk-outcome";
      outcome.textContent = deal.lastOutcome;
      content.append(outcome);
    }
  }
}

function updateRiskyDealStatus() {
  const deal = state.riskyDeal;
  if (deal.active || deal.cooldownUntil <= 0) return;
  const remainingMs = deal.cooldownUntil - Date.now();
  if (remainingMs <= 0) {
    deal.cooldownUntil = 0;
    save();
    renderRiskyDeal();
    return;
  }
  const countdown = document.querySelector("[data-risk-countdown]");
  if (countdown) countdown.textContent = `${Math.ceil(remainingMs / 1000)}s`;
}

function startRiskyDeal(kind) {
  const type = riskyDealTypes[kind];
  const stake = getRiskyDealStake(kind);
  if (!type || stake < 100 || state.riskyDeal.active || state.riskyDeal.cooldownUntil > Date.now()) return;

  state.cash -= stake;
  state.riskyDeal = {
    active: true,
    kind,
    difficulty: state.riskyDeal.difficulty,
    stake,
    sequence: Array.from(
      { length: getRiskyDealSequenceLength(kind, state.riskyDeal.difficulty) },
      () => RISKY_DEAL_SYMBOLS[Math.floor(Math.random() * RISKY_DEAL_SYMBOLS.length)],
    ),
    progress: 0,
    phase: "memorize",
    cooldownUntil: 0,
    lastOutcome: "",
  };
  save();
  renderWalletAndStatus();
  renderBusinesses();
  renderStocks();
  renderRiskyDeal();
}

function chooseRiskyDealSymbol(symbol) {
  const deal = state.riskyDeal;
  if (!deal.active || deal.phase !== "input" || !RISKY_DEAL_SYMBOLS.includes(symbol)) return;
  if (symbol !== deal.sequence[deal.progress]) {
    state.cash = 0;
    deal.active = false;
    deal.phase = "idle";
    deal.progress = 0;
    deal.sequence = [];
    deal.cooldownUntil = Date.now() + RISKY_DEAL_TIMEOUT_MS;
    deal.lastOutcome = "Deal failed: all cash lost.";
    save();
    render();
    renderRiskyDeal();
    toast("Caught! All your cash is gone. You are on a short timeout.");
    return;
  }

  deal.progress += 1;
  if (deal.progress === deal.sequence.length) {
    const payout = Math.floor(deal.stake * getRiskyDealPayoutMultiplier(deal.kind, deal.difficulty));
    state.cash += payout;
    recordPeakCash();
    deal.active = false;
    deal.phase = "idle";
    deal.sequence = [];
    deal.lastOutcome = `Deal completed. ${money(payout)} payout; ${money(payout - deal.stake)} profit.`;
    save();
    render();
    renderRiskyDeal();
    toast(`Pattern matched! You earned ${money(payout - deal.stake)} profit.`);
    return;
  }

  save();
  renderRiskyDeal();
}

function currentShiftBusinessId() {
  return state.openBusinessId && workPlans[state.openBusinessId] ? state.openBusinessId : null;
}

function currentShiftView() {
  const businessId = currentShiftBusinessId();
  return businessId ? businessViews[businessId]?.shift || null : null;
}

function getShiftState(businessId) {
  return businessId === "lemonade" ? state.lemonadeShift : state.workShifts[businessId];
}

function getShiftStage(businessId) {
  if (businessId !== "lemonade") return getShiftState(businessId).stage;
  const shift = state.lemonadeShift;
  return shift.hasPitcher ? 2 : shift.lemons >= 3 ? 1 : 0;
}

function nearbyShiftStation() {
  if (Math.abs(shiftPosition - 15) <= 11) return "supply";
  if (Math.abs(shiftPosition - 49) <= 11) return "prep";
  if (Math.abs(shiftPosition - 84) <= 12) return "counter";
  return null;
}

function updateShiftScene() {
  const businessId = currentShiftBusinessId();
  const view = currentShiftView();
  if (!businessId || !view) return;
  const plan = workPlans[businessId];
  const shift = getShiftState(businessId);
  const stage = getShiftStage(businessId);
  const station = nearbyShiftStation();
  const customerIndex = shift.completedOrders % plan.customerNames.length;
  view.player.style.left = `${shiftPosition}%`;
  view.supplyCount.textContent = businessId === "lemonade" ? `${shift.lemons}/3` : stage === 0 ? "0/1" : "1/1";
  view.productState.textContent = stage === 2 ? "Ready" : stage === 1 ? "In progress" : "Empty";
  view.customerName.textContent = plan.customerNames[customerIndex];
  view.customerOrder.textContent = plan.orders[customerIndex];
  view.menuOrder.textContent = plan.orders[customerIndex];
  view.customerFigure.className = `customer-figure customer-${customerIndex % 4}`;
  view.ordersCompleted.textContent = shift.completedOrders;
  const prepProgress = businessId === "lemonade" ? shift.juiceProgress : shift.prepProgress;
  view.juiceMeter.setAttribute("aria-valuenow", Math.round(prepProgress * 100));
  view.juiceFill.style.width = `${prepProgress * 100}%`;
  for (const [id, element] of Object.entries(view.stations)) {
    if (station === id) element.classList.add("station-near");
    else element.classList.remove("station-near");
  }

  if (stage === 2) {
    view.instruction.textContent = station === "counter"
      ? `${plan.customerNames[customerIndex]} is waiting! Press E or Space to ${plan.serveAction.toLowerCase()}.`
      : `Order ready. Walk to the customer and ${plan.serveAction.toLowerCase()}.`;
  } else if (stage === 1) {
    view.instruction.textContent = station === "prep"
      ? `Press and hold E or Space to ${plan.prepAction.toLowerCase()}.`
      : `Take your supplies to the ${plan.prepStation.toLowerCase()} to prepare the order.`;
  } else {
    view.instruction.textContent = station === "supply"
      ? `Press E or Space to ${plan.supplyAction.toLowerCase()}.`
      : `Walk to the ${plan.supplyStation.toLowerCase()} to collect what you need.`;
  }

  if (station === "supply") view.interactButton.textContent = stage === 0 ? plan.supplyAction : "Supplies ready";
  else if (station === "prep") view.interactButton.textContent = stage === 1 ? plan.prepAction : stage === 2 ? "Order ready" : "Need supplies";
  else if (station === "counter") view.interactButton.textContent = stage === 2 ? "Serve order" : "No order";
  else view.interactButton.textContent = "Interact";
}

function moveShift(amount) {
  if (!currentShiftView()) return;
  shiftPosition = Math.max(6, Math.min(94, shiftPosition + amount));
  updateShiftScene();
}

function refreshShiftGame() {
  save();
  updateShiftScene();
  renderWalletAndStatus();
  updateBusinessIndicators();
  renderStocks();
}

function interactWithShift(autoPrepare = false) {
  const businessId = currentShiftBusinessId();
  const view = currentShiftView();
  if (!businessId || !view || state.ownedBusinesses[businessId] < 1) return;
  const plan = workPlans[businessId];
  const shift = getShiftState(businessId);
  const stage = getShiftStage(businessId);
  const station = nearbyShiftStation();
  if (station === "supply") {
    if (stage !== 0) {
      toast("Finish preparing and serving this order first.");
      return;
    }
    if (businessId === "lemonade") shift.lemons = Math.min(3, shift.lemons + 1);
    else shift.stage = 1;
    refreshShiftGame();
    return;
  }
  if (station === "prep") {
    if (stage !== 1) {
      toast(stage === 2 ? "Your order is ready for the customer." : "Collect the supplies before preparing the order.");
      return;
    }
    shiftActionHeld = true;
    if (autoPrepare) {
      clearTimeout(shiftActionTimer);
      shiftActionTimer = setTimeout(() => {
        shiftActionHeld = false;
      }, plan.prepSeconds * 1000 + 300);
    }
    updateShiftScene();
    return;
  }
  if (station === "counter") {
    if (stage !== 2) {
      toast("The customer is waiting. Prepare their order first.");
      return;
    }
    const reward = Math.round(plan.reward * state.ownedBusinesses[businessId] * currentGameDifficulty().incomeMultiplier);
    state.cash += reward;
    state.businessStats[businessId].lifetimeNet += reward;
    state.businessStats[businessId].performance = Math.min(100, state.businessStats[businessId].performance + 2);
    shift.completedOrders += 1;
    if (businessId === "lemonade") {
      shift.lemons = 0;
      shift.juiceProgress = 0;
      shift.hasPitcher = false;
    } else {
      shift.stage = 0;
      shift.prepProgress = 0;
    }
    recordPeakCash();
    refreshShiftGame();
    toast(`Order served! You earned ${money(reward)} and your team got a boost.`);
  }
}

function handleShiftKeyDown(event) {
  const view = currentShiftView();
  if (!view || document.activeElement !== view.scene) return;
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") {
    event.preventDefault();
    shiftDirections.add("left");
  } else if (key === "arrowright" || key === "d") {
    event.preventDefault();
    shiftDirections.add("right");
  } else if ((key === "e" || key === " ") && !event.repeat) {
    event.preventDefault();
    interactWithShift();
  }
}

function handleShiftKeyUp(event) {
  const key = event.key.toLowerCase();
  if (key === "arrowleft" || key === "a") shiftDirections.delete("left");
  if (key === "arrowright" || key === "d") shiftDirections.delete("right");
  if (key === "e" || key === " ") shiftActionHeld = false;
}

function runShiftFrame(timestamp) {
  const elapsed = lastShiftFrame ? Math.min((timestamp - lastShiftFrame) / 1000, 0.05) : 0;
  lastShiftFrame = timestamp;
  let changed = false;
  const businessId = currentShiftBusinessId();
  const view = currentShiftView();
  if (view) {
    const direction = Number(shiftDirections.has("right")) - Number(shiftDirections.has("left"));
    if (direction !== 0) {
      shiftPosition = Math.max(6, Math.min(94, shiftPosition + direction * 24 * elapsed));
      changed = true;
      view.player.classList.add("walking");
      if (direction < 0) view.player.classList.add("facing-left");
      else view.player.classList.remove("facing-left");
    } else {
      view.player.classList.remove("walking");
    }
  }
  if (businessId && view && shiftActionHeld && nearbyShiftStation() === "prep" && getShiftStage(businessId) === 1) {
    const shift = getShiftState(businessId);
    const progressKey = businessId === "lemonade" ? "juiceProgress" : "prepProgress";
    shift[progressKey] = Math.min(1, shift[progressKey] + elapsed / workPlans[businessId].prepSeconds);
    changed = true;
    if (shift[progressKey] >= 1) {
      if (businessId === "lemonade") {
        shift.lemons = 0;
        shift.hasPitcher = true;
      } else {
        shift.stage = 2;
      }
      shiftActionHeld = false;
      clearTimeout(shiftActionTimer);
      save();
      toast(`${workPlans[businessId].orders[getShiftState(businessId).completedOrders % workPlans[businessId].orders.length]} is ready. Take it to the customer!`);
    }
  }
  if (changed) updateShiftScene();
  window.requestAnimationFrame(runShiftFrame);
}

function createWorkShift(business) {
  const plan = workPlans[business.id];
  const shift = getShiftState(business.id);
  const customerIndex = shift.completedOrders % plan.customerNames.length;
  const shopStyle = shopStyles.find(({ id }) => id === state.shopStyle) || shopStyles[0];
  const game = document.createElement("section");
  game.className = "lemonade-game";
  const heading = document.createElement("div");
  heading.className = "mini-game-heading";
  heading.innerHTML = `<span class="eyebrow">YOUR SHIFT</span><strong>Run ${business.name.toLowerCase()}</strong><small>Work the stations, prepare the order, then serve your customer.</small>`;
  game.append(heading);

  const scene = document.createElement("div");
  scene.className = `lemonade-shift-scene scene-${business.id}${business.id === "lemonade" ? ` ${shopStyle.color}` : ""}`;
  scene.tabIndex = 0;
  scene.setAttribute("role", "group");
  scene.setAttribute("aria-label", `${business.name} work shift. Focus here and use the arrow keys or A and D to walk.`);
  scene.innerHTML = `<div class="scene-sky"><span class="scene-cloud cloud-one"></span><span class="scene-cloud cloud-two"></span><span class="scene-sun"></span><span class="skyline"></span></div>
    <div class="scene-awning"><span>${business.name.toUpperCase()}</span><small>FRESH · LOCAL · MADE WITH CARE</small><b class="open-sign">OPEN</b></div>
    <div class="scene-wall"><div class="scene-window"><span class="window-crossbar"></span><span class="window-plant"></span></div>
      <div class="menu-board"><span>MENU</span><b data-menu-order>${plan.orders[customerIndex]}</b><i>made fresh today</i></div>
      <div class="wall-shelf shelf-one"><i></i><i></i><i></i></div><div class="wall-shelf shelf-two"><i></i><i></i><i></i></div>
      <div class="wall-clock"><i></i></div><div class="wall-frame"></div><div class="wall-lamp"></div>
    </div>
    <div class="service-counter"></div>
    <div class="shop-prop prop-one">${business.id === "coffee" ? "☕" : business.id === "delivery" ? "📋" : business.id === "solar" ? "🔋" : "🍋"}</div>
    <div class="shop-prop prop-two">${business.id === "coffee" ? "🥐" : business.id === "delivery" ? "📦" : business.id === "solar" ? "⚡" : "🌿"}</div>
    <div class="shift-station station-supply" data-station="supply"><span class="station-equipment"><span class="station-emoji">${plan.supplyIcon}</span></span><span class="station-label">${plan.supplyStation}</span><span class="station-detail">${plan.supplyDetail}</span></div>
    <div class="shift-station station-prep" data-station="prep"><span class="station-equipment"><span class="station-emoji">${plan.prepIcon}</span><span class="equipment-light"></span></span><span class="station-label">${plan.prepStation}</span><span class="station-detail">${plan.prepDetail}</span></div>
    <div class="shift-station station-counter" data-station="counter"><span class="customer-order" data-customer-order>${plan.orders[customerIndex]}</span><span class="customer-figure customer-${customerIndex % 4}" aria-hidden="true"><i></i><b></b><em></em></span><span class="customer-name" data-customer-name>${plan.customerNames[customerIndex]}</span><span class="station-label">${plan.customerStation}</span></div>
    <div class="queue-customer queue-customer-one" aria-hidden="true"><i></i><b></b></div><div class="queue-customer queue-customer-two" aria-hidden="true"><i></i><b></b></div>
    <div class="scene-floor"><span class="floor-mat"></span></div>
    <div class="shift-person uniform-${business.id}" data-player aria-label="Your worker"><span class="person-shadow"></span><span class="person-head"><span class="person-hair"></span><span class="person-eye"></span><span class="person-smile"></span></span><span class="person-body"><span class="person-apron"></span><span class="person-badge"></span></span><span class="person-arm arm-left"></span><span class="person-arm arm-right"></span><span class="person-leg leg-left"></span><span class="person-leg leg-right"></span></div>`;
  scene.addEventListener("click", () => scene.focus());
  game.append(scene);

  const status = document.createElement("div");
  status.className = "shift-status";
  const instruction = document.createElement("strong");
  instruction.className = "shift-instruction";
  const inventory = document.createElement("div");
  inventory.className = "shift-inventory";
  const supply = document.createElement("span");
  supply.innerHTML = `${plan.supplyIcon} <b data-shift-supply></b>`;
  const product = document.createElement("span");
  product.innerHTML = `${plan.prepIcon} <b data-shift-product></b>`;
  const completed = document.createElement("span");
  completed.innerHTML = `✓ <b data-shift-orders>${shift.completedOrders}</b>`;
  inventory.append(supply, product, completed);
  status.append(instruction, inventory);
  game.append(status);

  const prepMeter = document.createElement("div");
  prepMeter.className = "juice-meter";
  prepMeter.setAttribute("role", "progressbar");
  prepMeter.setAttribute("aria-label", `${plan.prepAction} progress`);
  prepMeter.setAttribute("aria-valuemin", "0");
  prepMeter.setAttribute("aria-valuemax", "100");
  prepMeter.setAttribute("aria-valuenow", "0");
  const prepFill = document.createElement("span");
  prepMeter.append(prepFill);
  game.append(prepMeter);

  const controls = document.createElement("div");
  controls.className = "shift-controls";
  const leftButton = document.createElement("button");
  leftButton.className = "shift-control move-control";
  leftButton.type = "button";
  leftButton.textContent = "←";
  leftButton.setAttribute("aria-label", "Walk left");
  leftButton.addEventListener("click", () => moveShift(-8));
  const interactButton = document.createElement("button");
  interactButton.className = "shift-control interact-control";
  interactButton.type = "button";
  interactButton.textContent = "Interact";
  interactButton.addEventListener("click", () => interactWithShift(true));
  const rightButton = document.createElement("button");
  rightButton.className = "shift-control move-control";
  rightButton.type = "button";
  rightButton.textContent = "→";
  rightButton.setAttribute("aria-label", "Walk right");
  rightButton.addEventListener("click", () => moveShift(8));
  controls.append(leftButton, interactButton, rightButton);
  game.append(controls);
  const keyboardHelp = document.createElement("p");
  keyboardHelp.className = "keyboard-help";
  keyboardHelp.textContent = "Click the scene, then walk with A / D or ← / →. Collect supplies, then hold E or Space at the machine.";
  game.append(keyboardHelp);

  return {
    game,
    view: {
      scene,
      player: scene.querySelector("[data-player]"),
      stations: {
        supply: scene.querySelector('[data-station="supply"]'),
        prep: scene.querySelector('[data-station="prep"]'),
        counter: scene.querySelector('[data-station="counter"]'),
      },
      instruction,
      supplyCount: supply.querySelector("[data-shift-supply]"),
      productState: product.querySelector("[data-shift-product]"),
      ordersCompleted: completed.querySelector("[data-shift-orders]"),
      customerName: scene.querySelector("[data-customer-name]"),
      customerOrder: scene.querySelector("[data-customer-order]"),
      customerFigure: scene.querySelector(".customer-figure"),
      menuOrder: scene.querySelector("[data-menu-order]"),
      juiceMeter: prepMeter,
      juiceFill: prepFill,
      interactButton,
    },
  };
}

function renderBusinesses() {
  const list = document.getElementById("business-list");
  list.replaceChildren();
  businessViews = {};
  businesses.forEach((business) => {
    const owned = state.ownedBusinesses[business.id] || 0;
    const stats = state.businessStats[business.id];
    const incomePerUnit = businessBaseIncomePerUnit(business);
    const purchaseCost = businessPurchaseCost(business);
    const affordable = state.cash >= purchaseCost;
    const card = document.createElement("div");
    card.className = "business-card";
    const top = document.createElement("div");
    top.className = "business-card-top";
    const info = document.createElement("button");
    info.className = "business-info business-open";
    info.type = "button";
    info.disabled = owned < 1;
    info.setAttribute("aria-expanded", state.openBusinessId === business.id ? "true" : "false");
    info.setAttribute("aria-label", `${state.openBusinessId === business.id ? "Close" : "Manage"} ${business.name}`);
    info.innerHTML = `<span class="business-icon">${business.icon}</span><span class="business-title"><strong>${business.name}</strong><small>${owned ? `${money(incomePerUnit)} base / sec each` : "Open your first location"}</small></span><span class="business-chevron">${state.openBusinessId === business.id ? "−" : "+"}</span>`;
    info.addEventListener("click", () => {
      shiftDirections.clear();
      shiftActionHeld = false;
      clearTimeout(shiftActionTimer);
      state.openBusinessId = state.openBusinessId === business.id ? null : business.id;
      shiftPosition = 15;
      save();
      render();
    });
    const count = document.createElement("span");
    count.className = "business-count";
    count.textContent = `× ${owned}`;
    const buyButton = document.createElement("button");
    buyButton.className = "buy-button";
    buyButton.type = "button";
    buyButton.disabled = !affordable;
    buyButton.setAttribute("aria-label", `Buy ${business.name} for ${money(purchaseCost)}`);
    buyButton.innerHTML = `<span>${money(purchaseCost)}</span><span class="buy-arrow">+</span>`;
    buyButton.addEventListener("click", () => buyBusiness(business));
    top.append(info, count, buyButton);
    card.append(top);
    businessViews[business.id] = { buyButton, upgrades: [], shopStyles: [] };

    if (owned > 0 && state.openBusinessId === business.id) {
      const detail = document.createElement("div");
      detail.className = "business-detail";
      const netPerUnit = businessNetPerUnit(business);
      const performanceLabel = stats.performance >= 75 ? "Thriving" : stats.performance >= 55 ? "Steady" : stats.performance >= 40 ? "Needs support" : "Losing money";
      const performance = document.createElement("section");
      performance.className = "worker-performance";
      performance.innerHTML = `<div class="worker-heading"><span class="worker-icon">♧</span><div class="worker-title"><strong>Your team</strong><small data-worker-label>${owned * 3} ${owned * 3 === 1 ? "worker" : "workers"} · ${performanceLabel}</small></div><span class="worker-score" data-worker-score>${Math.round(stats.performance)}%</span></div>
        <div class="worker-meter" role="progressbar" aria-label="${business.name} worker performance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(stats.performance)}"><span data-worker-meter style="width:${stats.performance}%"></span></div>
        <div class="worker-results"><span>Current net</span><strong data-worker-net class="${netPerUnit < 0 ? "negative" : "positive"}">${signedMoney(netPerUnit * owned)} / sec</strong></div>
        <div class="worker-results"><span>Business lifetime net</span><span data-worker-lifetime class="${stats.lifetimeNet < 0 ? "negative" : "positive"}">${signedMoney(stats.lifetimeNet)}</span></div>`;
      detail.append(performance);

      const training = document.createElement("button");
      const trainingCost = teamTrainingCost(business);
      training.className = "training-button";
      training.type = "button";
      training.disabled = state.cash < trainingCost || stats.training >= MAX_TEAM_TRAINING_LEVEL;
      const trainingDescription = document.createElement("span");
      trainingDescription.innerHTML = `<strong>Train your team · Lv. ${stats.training}/${MAX_TEAM_TRAINING_LEVEL}</strong><small>Raise their skill and earning potential</small>`;
      const trainingPrice = document.createElement("span");
      trainingPrice.textContent = stats.training >= MAX_TEAM_TRAINING_LEVEL ? "MAX" : money(trainingCost);
      training.append(trainingDescription, trainingPrice);
      training.addEventListener("click", () => trainTeam(business));
      detail.append(training);
      businessViews[business.id].performanceLabel = performance.querySelector("[data-worker-label]");
      businessViews[business.id].performanceScore = performance.querySelector("[data-worker-score]");
      businessViews[business.id].performanceMeter = performance.querySelector(".worker-meter");
      businessViews[business.id].performanceFill = performance.querySelector("[data-worker-meter]");
      businessViews[business.id].net = performance.querySelector("[data-worker-net]");
      businessViews[business.id].lifetimeNet = performance.querySelector("[data-worker-lifetime]");
      businessViews[business.id].training = training;
      businessViews[business.id].trainingPrice = trainingPrice;

      const investmentRow = document.createElement("div");
      investmentRow.className = "business-investments";
      for (const [type, title, bonus] of [
        ["marketing", "Marketing", "+25% income"],
        ["infrastructure", "Infrastructure", "+50% income"],
      ]) {
        const level = state.businessUpgrades[business.id][type];
        const cost = businessUpgradeCost(business, type);
        const upgradeButton = document.createElement("button");
        upgradeButton.className = "investment-button";
        upgradeButton.type = "button";
        upgradeButton.disabled = state.cash < cost || level >= MAX_BUSINESS_UPGRADE_LEVEL;
        upgradeButton.setAttribute("aria-label", `${title} level ${level + 1} for ${money(cost)}`);
        const description = document.createElement("span");
        description.innerHTML = `<span class="investment-title">${title}</span><span class="investment-level">Lv. ${level} · ${bonus}</span>`;
        const price = document.createElement("span");
        price.className = "investment-cost";
        price.textContent = level >= MAX_BUSINESS_UPGRADE_LEVEL ? "MAX" : money(cost);
        upgradeButton.append(description, price);
        upgradeButton.addEventListener("click", () => upgradeBusiness(business, type));
        investmentRow.append(upgradeButton);
        businessViews[business.id].upgrades.push({ button: upgradeButton, type, price });
      }
      detail.append(investmentRow);

      const workShift = createWorkShift(business);
      detail.append(workShift.game);
      businessViews[business.id].shift = workShift.view;
      updateShiftScene();

      if (business.id === "lemonade") {
        const customization = document.createElement("div");
        customization.className = "shop-customization";
        const customizationHeading = document.createElement("div");
        customizationHeading.className = "customization-heading";
        customizationHeading.innerHTML = "<strong>Make it your shop</strong><small>Unlock a look, then select it.</small>";
        customization.append(customizationHeading);
        const styles = document.createElement("div");
        styles.className = "shop-style-list";
        shopStyles.forEach((shopStyle) => {
          const unlocked = state.ownedShopStyles.includes(shopStyle.id);
          const selected = state.shopStyle === shopStyle.id;
          const styleButton = document.createElement("button");
          styleButton.className = `shop-style${selected ? " selected" : ""}`;
          styleButton.type = "button";
          styleButton.disabled = !unlocked && state.cash < shopStyle.cost;
          styleButton.setAttribute("aria-pressed", selected ? "true" : "false");
          styleButton.innerHTML = `<span class="style-swatch ${shopStyle.color}"></span><span class="style-name">${shopStyle.name}</span><span class="style-price">${selected ? "ON" : unlocked ? "USE" : money(shopStyle.cost)}</span>`;
          styleButton.addEventListener("click", () => chooseShopStyle(shopStyle));
          styles.append(styleButton);
          businessViews[business.id].shopStyles.push({ button: styleButton, style: shopStyle });
        });
        customization.append(styles);
        detail.append(customization);
      }
      card.append(detail);
    }
    list.append(card);
  });
}

function stockChartMarkup(stock) {
  const history = state.priceHistory[stock.id];
  const prices = history.length ? history : [state.prices[stock.id]];
  const minimum = Math.min(...prices);
  const maximum = Math.max(...prices);
  const padding = Math.max((maximum - minimum) * 0.12, maximum * 0.01, 0.5);
  const lower = minimum - padding;
  const range = Math.max(maximum - minimum + padding * 2, 1);
  const points = prices.map((price, index) => {
    const x = prices.length === 1 ? 100 : (index / (prices.length - 1)) * 100;
    const y = 28 - ((price - lower) / range) * 24;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const path = points.map((point, index) => `${index ? "L" : "M"}${point}`).join(" ");
  const firstPrice = prices[0];
  const lastPrice = prices[prices.length - 1];
  const trend = lastPrice >= firstPrice ? "up" : "down";
  const areaPath = `${path} L100,32 L0,32 Z`;
  const endpoint = points[points.length - 1].split(",");
  return `<div class="stock-chart ${trend}">
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" role="img" aria-label="Recent simulated price trend for ${stock.symbol}">
      <path class="chart-area" d="${areaPath}"></path>
      <path class="chart-line" d="${path}"></path>
      <circle class="chart-endpoint" cx="${endpoint[0]}" cy="${endpoint[1]}" r="1.8"></circle>
    </svg>
    <div class="chart-labels"><span>30 TICKS AGO</span><span>NOW</span></div>
  </div>`;
}

function renderStocks() {
  const list = document.getElementById("stock-list");
  list.replaceChildren();
  let portfolioValue = 0;
  let costBasis = 0;
  stocks.forEach((stock) => {
    const price = state.prices[stock.id];
    const change = state.changes[stock.id];
    const holding = state.holdings[stock.id];
    portfolioValue += price * holding.shares;
    costBasis += holding.costBasis * holding.shares;

    const card = document.createElement("article");
    card.className = "stock-card";
    const top = document.createElement("div");
    top.className = "stock-top";
    top.innerHTML = `<div class="stock-identity"><span class="stock-logo ${stock.tone}">${stock.logo}</span><div class="stock-name"><strong>${stock.name}</strong><small>${stock.symbol}</small></div></div>
      <div class="stock-price"><strong>${money(price)}</strong><span class="stock-change ${change >= 0 ? "positive" : "negative"}">${change >= 0 ? "+" : ""}${change.toFixed(2)}%</span></div>`;

    const bottom = document.createElement("div");
    bottom.className = "stock-bottom";
    const owned = document.createElement("span");
    owned.className = "owned-shares";
    owned.textContent = `You own ${holding.shares} ${holding.shares === 1 ? "share" : "shares"}`;
    const actions = document.createElement("div");
    actions.className = "stock-actions";
    const buyButton = document.createElement("button");
    buyButton.className = "stock-action";
    buyButton.type = "button";
    buyButton.textContent = "Buy 1";
    buyButton.disabled = state.cash < price;
    buyButton.setAttribute("aria-label", `Buy one ${stock.symbol} share for ${money(price)}`);
    buyButton.addEventListener("click", () => buyStock(stock));
    const sellButton = document.createElement("button");
    sellButton.className = "stock-action sell";
    sellButton.type = "button";
    sellButton.textContent = "Sell 1";
    sellButton.disabled = holding.shares < 1;
    sellButton.setAttribute("aria-label", `Sell one ${stock.symbol} share`);
    sellButton.addEventListener("click", () => sellStock(stock));
    actions.append(buyButton, sellButton);
    bottom.append(owned, actions);
    card.append(top);
    card.insertAdjacentHTML("beforeend", stockChartMarkup(stock));
    card.append(bottom);
    list.append(card);
  });
  const pnl = portfolioValue - costBasis;
  document.getElementById("portfolio-value").textContent = money(portfolioValue);
  const pnlElement = document.getElementById("portfolio-pnl");
  pnlElement.textContent = `${pnl >= 0 ? "+" : "−"}${money(Math.abs(pnl))}`;
  pnlElement.className = pnl >= 0 ? "positive" : "negative";
  document.getElementById("sell-all-stocks").disabled = stocks.every(
    (stock) => state.holdings[stock.id].shares < 1,
  );
}

function renderWalletAndStatus() {
  document.getElementById("balance").textContent = money(state.cash);
  document.getElementById("income-rate").textContent = `${signedMoney(totalIncome())} / sec`;
  const businessIncomeElement = document.getElementById("business-income");
  businessIncomeElement.textContent = `${signedMoney(businessIncome())} / sec`;
  businessIncomeElement.className = businessIncome() < 0 ? "income-pill negative" : "income-pill";
  document.getElementById("click-value").textContent = `+${money(clickValue())}`;
  document.getElementById("upgrade-cost").textContent = money(upgradeCost());
  document.getElementById("upgrade-detail").textContent = `Next tap earns ${money(clickValue(state.clickLevel + 1))}`;
  document.getElementById("upgrade-button").disabled = state.cash < upgradeCost();
  document.getElementById("game-mode-label").textContent = `${currentGameDifficulty().name.toUpperCase()} MODE`;
  const statusIndex = statusLevels.reduce(
    (currentIndex, level, index) => state.cash >= level.threshold ? index : currentIndex,
    0,
  );
  const currentStatus = statusLevels[statusIndex];
  const nextStatus = statusLevels[statusIndex + 1];
  document.getElementById("player-status").textContent = currentStatus.name;
  const progressBar = document.getElementById("rank-progress");
  const progressFill = document.getElementById("rank-progress-fill");
  if (nextStatus) {
    const progress = ((state.cash - currentStatus.threshold) / (nextStatus.threshold - currentStatus.threshold)) * 100;
    progressBar.setAttribute("aria-valuenow", Math.floor(progress));
    progressFill.style.width = `${progress}%`;
    document.getElementById("rank-caption").textContent = `Next: ${nextStatus.name} at ${money(nextStatus.threshold)}`;
  } else {
    progressBar.setAttribute("aria-valuenow", 100);
    progressFill.style.width = "100%";
    document.getElementById("rank-caption").textContent = "Top status reached";
  }
}

function updateBusinessIndicators() {
  businesses.forEach((business) => {
    const view = businessViews[business.id];
    if (!view) return;
    const owned = state.ownedBusinesses[business.id] || 0;
    view.buyButton.disabled = state.cash < businessPurchaseCost(business);
    if (view.training) {
      const stats = state.businessStats[business.id];
      view.performanceLabel.textContent = `${owned * 3} ${owned * 3 === 1 ? "worker" : "workers"} · ${stats.performance >= 75 ? "Thriving" : stats.performance >= 55 ? "Steady" : stats.performance >= 40 ? "Needs support" : "Losing money"}`;
      view.performanceScore.textContent = `${Math.round(stats.performance)}%`;
      view.performanceMeter.setAttribute("aria-valuenow", Math.round(stats.performance));
      view.performanceFill.style.width = `${stats.performance}%`;
      const net = businessNetPerUnit(business) * owned;
      view.net.textContent = `${signedMoney(net)} / sec`;
      view.net.className = net < 0 ? "negative" : "positive";
      view.lifetimeNet.textContent = signedMoney(stats.lifetimeNet);
      view.lifetimeNet.className = stats.lifetimeNet < 0 ? "negative" : "positive";
      const trainingCost = teamTrainingCost(business);
      view.training.disabled = state.cash < trainingCost || stats.training >= MAX_TEAM_TRAINING_LEVEL;
      view.trainingPrice.textContent = stats.training >= MAX_TEAM_TRAINING_LEVEL ? "MAX" : money(trainingCost);
    }
    view.upgrades.forEach(({ button, type }) => {
      const level = state.businessUpgrades[business.id][type];
      button.disabled = state.cash < businessUpgradeCost(business, type) || level >= MAX_BUSINESS_UPGRADE_LEVEL;
    });
    view.shopStyles.forEach(({ button, style }) => {
      button.disabled = !state.ownedShopStyles.includes(style.id) && state.cash < style.cost;
    });
  });
}

function render() {
  document.getElementById("game-start-screen").hidden = state.difficultyChosen;
  renderWalletAndStatus();
  renderBusinesses();
  renderStocks();
  renderRiskyDeal();
}

function buyBusiness(business) {
  const cost = businessPurchaseCost(business);
  if (state.cash < cost) return;
  state.cash -= cost;
  state.ownedBusinesses[business.id] += 1;
  state.openBusinessId = business.id;
  save();
  render();
  toast(`${business.name} is open! Tap it to manage your team.`);
}

function trainTeam(business) {
  const stats = state.businessStats[business.id];
  const cost = teamTrainingCost(business);
  if (state.ownedBusinesses[business.id] < 1 || stats.training >= MAX_TEAM_TRAINING_LEVEL || state.cash < cost) return;
  state.cash -= cost;
  stats.training += 1;
  stats.performance = Math.min(100, stats.performance + 8);
  save();
  render();
  toast(`${business.name} team trained. Their skills and performance improved!`);
}

function chooseShopStyle(shopStyle) {
  const unlocked = state.ownedShopStyles.includes(shopStyle.id);
  if (!unlocked && state.cash < shopStyle.cost) return;
  if (!unlocked) {
    state.cash -= shopStyle.cost;
    state.ownedShopStyles.push(shopStyle.id);
  }
  state.shopStyle = shopStyle.id;
  save();
  render();
  toast(`${shopStyle.name} style ${unlocked ? "selected" : "unlocked"}!`);
}

function upgradeBusiness(business, type) {
  const level = state.businessUpgrades[business.id][type];
  const cost = businessUpgradeCost(business, type);
  if (state.ownedBusinesses[business.id] < 1 || level >= MAX_BUSINESS_UPGRADE_LEVEL || state.cash < cost) return;
  state.cash -= cost;
  state.businessUpgrades[business.id][type] += 1;
  save();
  render();
  const title = type === "marketing" ? "Marketing" : "Infrastructure";
  toast(`${business.name} ${title.toLowerCase()} upgraded to level ${level + 1}`);
}

function buyStock(stock) {
  const price = state.prices[stock.id];
  if (state.cash < price) return;
  state.cash -= price;
  const holding = state.holdings[stock.id];
  holding.costBasis = (holding.costBasis * holding.shares + price) / (holding.shares + 1);
  holding.shares += 1;
  save();
  render();
  toast(`Bought 1 ${stock.symbol} share`);
}

function sellStock(stock) {
  const holding = state.holdings[stock.id];
  if (holding.shares < 1) return;
  state.cash += state.prices[stock.id];
  recordPeakCash();
  holding.shares -= 1;
  if (holding.shares === 0) holding.costBasis = 0;
  save();
  render();
  toast(`Sold 1 ${stock.symbol} share`);
}

function sellAllStocks() {
  let sharesSold = 0;
  let proceeds = 0;
  stocks.forEach((stock) => {
    const holding = state.holdings[stock.id];
    if (holding.shares < 1) return;
    sharesSold += holding.shares;
    proceeds += state.prices[stock.id] * holding.shares;
    holding.shares = 0;
    holding.costBasis = 0;
  });
  if (sharesSold < 1) return;
  state.cash += proceeds;
  recordPeakCash();
  save();
  render();
  toast(`Sold all ${sharesSold} shares for ${money(proceeds)}`);
}

document.getElementById("work-button").addEventListener("click", () => {
  state.cash += clickValue();
  recordPeakCash();
  save();
  render();
});

document.getElementById("start-easy").addEventListener("click", () => chooseGameDifficulty("easy"));
document.getElementById("start-medium").addEventListener("click", () => chooseGameDifficulty("medium"));
document.getElementById("start-hard").addEventListener("click", () => chooseGameDifficulty("hard"));
document.getElementById("sell-all-stocks").addEventListener("click", sellAllStocks);

document.getElementById("upgrade-button").addEventListener("click", () => {
  const cost = upgradeCost();
  if (state.cash < cost) return;
  state.cash -= cost;
  state.clickLevel += 1;
  save();
  render();
  toast(`Your tap now earns ${money(clickValue())}!`);
});

document.getElementById("reset-button").addEventListener("click", () => {
  if (!window.confirm("Reset your game and clear all saved progress?")) return;
  shiftPosition = 15;
  shiftDirections.clear();
  shiftActionHeld = false;
  clearTimeout(shiftActionTimer);
  state = freshState();
  save();
  render();
  toast("Fresh start. Make your first move!");
});

document.addEventListener("keydown", handleShiftKeyDown);
document.addEventListener("keyup", handleShiftKeyUp);
window.addEventListener("blur", () => {
  shiftDirections.clear();
  shiftActionHeld = false;
});

setInterval(() => {
  if (!state.difficultyChosen) return;
  let netIncome = 0;
  businesses.forEach((business) => {
    const owned = state.ownedBusinesses[business.id] || 0;
    if (owned < 1) return;
    const stats = state.businessStats[business.id];
    const upgrades = state.businessUpgrades[business.id];
    const targetPerformance = Math.max(20, Math.min(95, 64 + currentGameDifficulty().performanceBonus + stats.training * 3 + upgrades.infrastructure * 1.5 + upgrades.marketing));
    const businessEvent = Math.random() < 0.08 ? (Math.random() < 0.55 ? -14 : 14) : 0;
    stats.performance = Math.max(0, Math.min(100, stats.performance + (targetPerformance - stats.performance) * 0.08 + (Math.random() - 0.5) * 8 + businessEvent));
    stats.lastNet = businessNetPerUnit(business) * owned;
    stats.lifetimeNet += stats.lastNet;
    netIncome += stats.lastNet;
  });
  state.cash = Math.max(0, state.cash + netIncome);
  if (netIncome > 0) recordPeakCash();

  stocks.forEach((stock) => {
    const previousPrice = state.prices[stock.id];
    const randomMove = (Math.random() * 2 - 1) * stock.volatility * currentGameDifficulty().stockVolatilityMultiplier;
    const newPrice = Math.max(1, previousPrice * (1 + randomMove));
    state.prices[stock.id] = Math.round(newPrice * 100) / 100;
    state.changes[stock.id] = ((state.prices[stock.id] - previousPrice) / previousPrice) * 100;
    state.priceHistory[stock.id].push(state.prices[stock.id]);
    if (state.priceHistory[stock.id].length > 30) state.priceHistory[stock.id].shift();
  });

  save();
  renderWalletAndStatus();
  updateBusinessIndicators();
  renderStocks();
  updateRiskyDealStatus();
}, 1000);

render();
if (typeof window.requestAnimationFrame === "function") {
  window.requestAnimationFrame(runShiftFrame);
}
