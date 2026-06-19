import type {
  GameLogEntry,
  GameResult,
  GameState,
  ManagerDecision,
  ManagerGrade,
  OutcomeType,
  Score,
  Situation,
  Strategy,
  StrategyKey
} from "../types/game";

type OutcomeProbability = Record<OutcomeType, number>;

type OutcomeImpact = {
  momentumChange: number;
  fanTrustChange: number;
  managerScoreChange: number;
};

type StrategySide = "offense" | "defense";

export const STRATEGIES: readonly Strategy[] = [
  {
    key: "swingAway",
    name: "강공",
    description: "타자에게 자유롭게 승부를 맡겨 장타와 득점을 노립니다.",
    riskLevel: "Medium",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  },
  {
    key: "sacrificeBunt",
    name: "희생 번트",
    description: "아웃 하나를 감수하고 주자를 득점권으로 보냅니다.",
    riskLevel: "Low",
    expectedOutcomeTypes: ["success", "neutral"]
  },
  {
    key: "stealBase",
    name: "도루",
    description: "빠른 주루로 수비를 흔들고 득점권을 만듭니다.",
    riskLevel: "High",
    expectedOutcomeTypes: ["success", "failure"]
  },
  {
    key: "hitAndRun",
    name: "히트 앤드 런",
    description: "주자를 움직이며 타격을 연결해 수비 빈틈을 노립니다.",
    riskLevel: "High",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  },
  {
    key: "pinchHitter",
    name: "대타 기용",
    description: "상황에 더 맞는 타자를 투입해 승부수를 던집니다.",
    riskLevel: "Medium",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  },
  {
    key: "intentionalWalk",
    name: "고의사구",
    description: "위험한 타자를 피하고 다음 타자와 승부합니다.",
    riskLevel: "Medium",
    expectedOutcomeTypes: ["neutral", "failure"]
  },
  {
    key: "pitchAround",
    name: "유인구 승부",
    description: "정면 승부를 피하면서 타자의 실수를 유도합니다.",
    riskLevel: "Medium",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  },
  {
    key: "changePitcher",
    name: "투수 교체",
    description: "새 투수를 올려 흐름을 바꾸고 위기를 끊습니다.",
    riskLevel: "Medium",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  },
  {
    key: "defensiveShift",
    name: "수비 시프트",
    description: "타구 방향을 예측해 수비 위치를 조정합니다.",
    riskLevel: "Low",
    expectedOutcomeTypes: ["success", "neutral", "failure"]
  }
];

export const CLUTCH_SITUATIONS: readonly Situation[] = [
  {
    id: "bottom-6-two-run-down-runner-first",
    title: "6회말 추격 시동",
    riskLevel: "Medium",
    inning: 6,
    isTopInning: false,
    battingTeam: "home",
    score: { home: 2, away: 4 },
    count: { balls: 1, strikes: 0, outs: 0 },
    runners: { first: true, second: false, third: false },
    description: "6회말 무사 1루, 후반 추격 흐름을 만들 수 있는 첫 승부처입니다.",
    availableStrategyKeys: ["swingAway", "stealBase", "hitAndRun", "sacrificeBunt"]
  },
  {
    id: "bottom-7-two-outs-bases-loaded",
    title: "7회말 만루 승부",
    riskLevel: "High",
    inning: 7,
    isTopInning: false,
    battingTeam: "home",
    score: { home: 3, away: 4 },
    count: { balls: 3, strikes: 2, outs: 2 },
    runners: { first: true, second: true, third: true },
    description: "7회말 2사 만루 풀카운트, 한 번의 선택이 경기 흐름을 크게 바꿉니다.",
    availableStrategyKeys: ["swingAway", "pinchHitter", "hitAndRun", "sacrificeBunt"]
  },
  {
    id: "top-8-tie-game-runners-corners",
    title: "8회초 수비 분기점",
    riskLevel: "Medium",
    inning: 8,
    isTopInning: true,
    battingTeam: "away",
    score: { home: 4, away: 4 },
    count: { balls: 2, strikes: 1, outs: 1 },
    runners: { first: true, second: false, third: true },
    description: "8회초 1사 1루와 3루, 상대의 흐름을 끊어야 하는 수비 승부처입니다.",
    availableStrategyKeys: ["intentionalWalk", "pitchAround", "changePitcher", "defensiveShift"]
  },
  {
    id: "top-9-one-run-lead-dangerous-hitter",
    title: "9회초 리드 수성",
    riskLevel: "High",
    inning: 9,
    isTopInning: true,
    battingTeam: "away",
    score: { home: 5, away: 4 },
    count: { balls: 0, strikes: 1, outs: 1 },
    runners: { first: false, second: true, third: false },
    description: "9회초 1사 2루, 장타력이 있는 가상 타자를 상대로 리드를 지켜야 합니다.",
    availableStrategyKeys: ["intentionalWalk", "pitchAround", "changePitcher", "defensiveShift"]
  },
  {
    id: "bottom-9-one-run-down-runner-second",
    title: "9회말 마지막 승부",
    riskLevel: "High",
    inning: 9,
    isTopInning: false,
    battingTeam: "home",
    score: { home: 4, away: 5 },
    count: { balls: 1, strikes: 1, outs: 1 },
    runners: { first: false, second: true, third: false },
    description: "9회말 1사 2루, 마지막 공격에서 클러치 선택이 필요합니다.",
    availableStrategyKeys: ["swingAway", "sacrificeBunt", "pinchHitter", "hitAndRun"]
  },
  {
    id: "top-10-extra-inning-runner-third",
    title: "연장 결승점 찬스",
    riskLevel: "High",
    inning: 10,
    isTopInning: true,
    battingTeam: "away",
    score: { home: 6, away: 6 },
    count: { balls: 2, strikes: 2, outs: 1 },
    runners: { first: false, second: false, third: true },
    description: "연장 10회초 동점, 1사 3루에서 결승점을 노릴 수 있습니다.",
    availableStrategyKeys: ["swingAway", "sacrificeBunt", "pinchHitter", "hitAndRun"]
  }
];

const INITIAL_MANAGER_SCORE = 50;
const INITIAL_MOMENTUM = 50;
const INITIAL_FAN_TRUST = 50;
const INITIAL_ROUND = 1;
const MAX_ROUND = 5;
const MIN_MANAGER_SCORE = 0;
const MAX_MANAGER_SCORE = 100;
const MIN_FLOW_VALUE = 0;
const MAX_FLOW_VALUE = 100;

const STRATEGY_SIDES: Record<StrategyKey, StrategySide> = {
  swingAway: "offense",
  sacrificeBunt: "offense",
  stealBase: "offense",
  hitAndRun: "offense",
  pinchHitter: "offense",
  intentionalWalk: "defense",
  pitchAround: "defense",
  changePitcher: "defense",
  defensiveShift: "defense"
};

const OUTCOME_PROBABILITIES: Record<StrategyKey, OutcomeProbability> = {
  swingAway: { success: 0.36, neutral: 0.34, failure: 0.3 },
  sacrificeBunt: { success: 0.58, neutral: 0.27, failure: 0.15 },
  stealBase: { success: 0.33, neutral: 0.17, failure: 0.5 },
  hitAndRun: { success: 0.34, neutral: 0.26, failure: 0.4 },
  pinchHitter: { success: 0.38, neutral: 0.32, failure: 0.3 },
  intentionalWalk: { success: 0.28, neutral: 0.48, failure: 0.24 },
  pitchAround: { success: 0.35, neutral: 0.37, failure: 0.28 },
  changePitcher: { success: 0.4, neutral: 0.33, failure: 0.27 },
  defensiveShift: { success: 0.31, neutral: 0.44, failure: 0.25 }
};

const OUTCOME_IMPACTS: Record<OutcomeType, OutcomeImpact> = {
  success: {
    momentumChange: 14,
    fanTrustChange: 10,
    managerScoreChange: 12
  },
  neutral: {
    momentumChange: 1,
    fanTrustChange: 0,
    managerScoreChange: 2
  },
  failure: {
    momentumChange: -13,
    fanTrustChange: -11,
    managerScoreChange: -10
  }
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function getInitialGameState(): GameState {
  const firstSituation = CLUTCH_SITUATIONS[0];

  return {
    phase: "inProgress",
    round: INITIAL_ROUND,
    gameOver: false,
    currentSituation: firstSituation,
    completedDecisions: [],
    totalScore: firstSituation.score,
    momentum: INITIAL_MOMENTUM,
    fanTrust: INITIAL_FAN_TRUST,
    managerScore: INITIAL_MANAGER_SCORE,
    gameLog: []
  };
}

export function calculateManagerGrade(gameState: GameState): ManagerGrade {
  const score = clamp(gameState.managerScore, MIN_MANAGER_SCORE, MAX_MANAGER_SCORE);

  if (score >= 95) return "S";
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 55) return "C";
  return "D";
}

export function getFinalComment(grade: ManagerGrade): string {
  const comments: Record<ManagerGrade, string> = {
    S: "완벽에 가까운 경기 운영이었습니다. 모든 승부처에서 흐름을 장악했습니다.",
    A: "훌륭한 판단이 많았습니다. 팀이 믿고 따를 만한 운영이었습니다.",
    B: "전체적으로 안정적인 경기 운영이었습니다. 몇몇 선택은 더 날카로울 수 있습니다.",
    C: "무난한 운영이었지만 결정적인 순간의 확신이 조금 부족했습니다.",
    D: "위기 대응이 흔들렸습니다. 상황별 위험도 판단을 다시 점검해야 합니다."
  };

  return comments[grade];
}

export function getResultLabel(gameState: GameState): string {
  const grade = calculateManagerGrade(gameState);
  const finalScore = gameState.totalScore;
  const scoreLabel = `${finalScore.away} - ${finalScore.home}`;

  return `감독 평가 ${grade} · 최종 스코어 ${scoreLabel}`;
}

export function getOutcomeByProbability(strategyKey: StrategyKey): OutcomeType {
  const probability = OUTCOME_PROBABILITIES[strategyKey];
  const randomValue = Math.random();
  const successLimit = probability.success;
  const neutralLimit = probability.success + probability.neutral;

  if (randomValue < successLimit) return "success";
  if (randomValue < neutralLimit) return "neutral";
  return "failure";
}

export function resolveStrategy(
  gameState: GameState,
  strategyKey: StrategyKey
): GameState {
  if (gameState.gameOver || !gameState.currentSituation) {
    return gameState;
  }

  const situation = gameState.currentSituation;
  const outcomeType = getOutcomeByProbability(strategyKey);
  const impact = OUTCOME_IMPACTS[outcomeType];
  const scoreChange = getScoreChange(situation, strategyKey, outcomeType);
  const nextTotalScore = addScore(gameState.totalScore, scoreChange);
  const nextRound = gameState.round + 1;
  const isGameOver = gameState.round >= MAX_ROUND;

  // 한 번의 작전 선택 결과를 의사결정 기록으로 남겨 이후 결과 화면에서 재사용합니다.
  const decision: ManagerDecision = {
    round: gameState.round,
    situationId: situation.id,
    selectedStrategyKey: strategyKey,
    outcomeType,
    scoreChange
  };

  // 화면에 노출할 수 있는 짧은 텍스트 로그를 별도로 쌓아 디버깅과 UI 표시를 쉽게 합니다.
  const logEntry: GameLogEntry = {
    round: gameState.round,
    situationId: situation.id,
    strategyKey,
    outcomeType,
    message: getLogMessage(situation, strategyKey, outcomeType),
    scoreChange,
    momentumChange: impact.momentumChange,
    fanTrustChange: impact.fanTrustChange
  };

  return {
    ...gameState,
    phase: isGameOver ? "finished" : "inProgress",
    round: isGameOver ? gameState.round : nextRound,
    gameOver: isGameOver,
    currentSituation: isGameOver ? null : getSituationByRound(nextRound),
    completedDecisions: [...gameState.completedDecisions, decision],
    totalScore: nextTotalScore,
    momentum: clamp(
      gameState.momentum + impact.momentumChange,
      MIN_FLOW_VALUE,
      MAX_FLOW_VALUE
    ),
    fanTrust: clamp(
      gameState.fanTrust + impact.fanTrustChange,
      MIN_FLOW_VALUE,
      MAX_FLOW_VALUE
    ),
    managerScore: clamp(
      gameState.managerScore + impact.managerScoreChange,
      MIN_MANAGER_SCORE,
      MAX_MANAGER_SCORE
    ),
    gameLog: [...gameState.gameLog, logEntry]
  };
}

export function createGameResult(gameState: GameState): GameResult {
  const grade = calculateManagerGrade(gameState);
  const outcomeType = getGameOutcomeType(gameState);

  return {
    grade,
    outcomeType,
    finalScore: gameState.totalScore,
    managerScore: clamp(gameState.managerScore, MIN_MANAGER_SCORE, MAX_MANAGER_SCORE),
    summary: getFinalComment(grade),
    decisions: gameState.completedDecisions
  };
}

function getGameOutcomeType(gameState: GameState): OutcomeType {
  const grade = calculateManagerGrade(gameState);

  if (grade === "S" || grade === "A" || grade === "B") return "success";
  if (grade === "C") return "neutral";
  return "failure";
}

function getSituationByRound(round: number): Situation | null {
  return CLUTCH_SITUATIONS[round - 1] ?? null;
}

function addScore(currentScore: Score, scoreChange: Score): Score {
  return {
    home: currentScore.home + scoreChange.home,
    away: currentScore.away + scoreChange.away
  };
}

function getScoreChange(
  situation: Situation,
  strategyKey: StrategyKey,
  outcomeType: OutcomeType
): Score {
  const noScoreChange = { home: 0, away: 0 };
  const strategySide = STRATEGY_SIDES[strategyKey];

  if (outcomeType === "neutral") {
    return noScoreChange;
  }

  // 공격 작전 성공은 득점으로, 수비 작전 실패는 상대 득점으로 단순화합니다.
  if (strategySide === "offense" && outcomeType === "success") {
    return getRunForBattingTeam(situation);
  }

  if (strategySide === "defense" && outcomeType === "failure") {
    return getRunForBattingTeam(situation);
  }

  return noScoreChange;
}

function getRunForBattingTeam(situation: Situation): Score {
  const runsScored = situation.runners.third && situation.runners.second ? 2 : 1;

  return {
    home: situation.battingTeam === "home" ? runsScored : 0,
    away: situation.battingTeam === "away" ? runsScored : 0
  };
}

function getLogMessage(
  situation: Situation,
  strategyKey: StrategyKey,
  outcomeType: OutcomeType
): string {
  const strategyName = getStrategyName(strategyKey);
  const resultText: Record<OutcomeType, string> = {
    success: "성공하며 흐름을 가져왔습니다.",
    neutral: "큰 변화 없이 상황을 이어갑니다.",
    failure: "실패하며 흐름을 내줬습니다."
  };

  return `${situation.inning}회 ${strategyName} 선택: ${resultText[outcomeType]}`;
}

function getStrategyName(strategyKey: StrategyKey): string {
  return STRATEGIES.find((strategy) => strategy.key === strategyKey)?.name ?? strategyKey;
}
