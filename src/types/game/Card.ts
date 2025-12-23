export type CardColor = "Red" | "Blue" | "Green" | "Yellow";

export type NormalCard = {
  type: "Normal";
  name: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  color: CardColor;
};

export type ActionCard = {
  type: "Action";
  name: "Reverse" | "Skip" | "Skip All" | "Discard All" | "Draw 2" | "Draw 4";
  color: CardColor;
};

export type WildCard = {
  type: "Wild";
  name: "Reverse Draw 4" | "Draw 6" | "Draw 10" | "Color Roulette";
  color: "black";
  chosenColor?: CardColor;
};

export type Card = NormalCard | ActionCard | WildCard;
