import type { Card } from "./Card";

export type Player = {
  username: string;
  socketId: string;
  hand: Card[];
  host: boolean;
};

export type PublicPlayer = {
  username: string;
  socketId: string;
  host: boolean;
  cardCount: number;
};
