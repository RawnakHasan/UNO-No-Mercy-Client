import type { Card } from "./Card.ts";
import type { Player } from "./Player.ts";

export type GamePhase = "waiting" | "playing" | "finished";

export type GameRoom = {
  players: Player[];
  phase: GamePhase;
  deck: Card[];
  discardPile: Card[];
  currentTurn: number;
  direction: 1 | -1;
};
