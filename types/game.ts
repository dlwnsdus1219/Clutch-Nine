export type RiskLevel = "Low" | "Medium" | "High";

export type OutcomeType = "success" | "neutral" | "failure";

export type StrategyKey =
  | "swingAway"
  | "sacrificeBunt"
  | "stealBase"
  | "hitAndRun"
  | "pinchHitter"
  | "intentionalWalk"
  | "pitchAround"
  | "changePitcher"
  | "defensiveShift";

export type ManagerGrade = "S" | "A" | "B" | "C" | "D";

export type TeamSide = "home" | "away";

export type GamePhase = "ready" | "inProgress" | "finished";

export type BaseRunners = {
  first: boolean;
  second: boolean;
  third: boolean;
};

export type Count = {
  balls: 0 | 1 | 2 | 3;
  strikes: 0 | 1 | 2;
  outs: 0 | 1 | 2;
};

export type Score = {
  home: number;
  away: number;
};

export type Strategy = {
  key: StrategyKey;
  name: string;
  description: string;
  riskLevel: RiskLevel;
  expectedOutcomeTypes: readonly OutcomeType[];
};

export type Situation = {
  id: string;
  title: string;
  riskLevel: RiskLevel;
  inning: number;
  isTopInning: boolean;
  battingTeam: TeamSide;
  score: Score;
  count: Count;
  runners: BaseRunners;
  description: string;
  availableStrategyKeys: readonly StrategyKey[];
};

export type ManagerDecision = {
  round: number;
  situationId: Situation["id"];
  selectedStrategyKey: StrategyKey;
  outcomeType: OutcomeType;
  scoreChange: Score;
};

export type GameLogEntry = {
  round: number;
  situationId: Situation["id"];
  strategyKey: StrategyKey;
  outcomeType: OutcomeType;
  message: string;
  scoreChange: Score;
  momentumChange: number;
  fanTrustChange: number;
};

export type GameState = {
  phase: GamePhase;
  round: number;
  gameOver: boolean;
  currentSituation: Situation | null;
  completedDecisions: readonly ManagerDecision[];
  totalScore: Score;
  momentum: number;
  fanTrust: number;
  managerScore: number;
  gameLog: readonly GameLogEntry[];
};

export type GameResult = {
  grade: ManagerGrade;
  outcomeType: OutcomeType;
  finalScore: Score;
  managerScore: number;
  summary: string;
  decisions: readonly ManagerDecision[];
};
