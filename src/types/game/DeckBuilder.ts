import type { Card, CardColor, NormalCard } from "./Card";

export const generateDeck = (): Card[] => {
  // 0 - 9 = 2x All Colors
  // All Action Card =

  const Deck: Card[] = [];
  const colors: CardColor[] = ["Red", "Blue", "Green", "Yellow"];

  colors.forEach((color) => {
    for (let i = 0; i <= 9; i++) {
      Deck.push({ type: "Normal", color, name: i as NormalCard["name"] });
      Deck.push({ type: "Normal", color, name: i as NormalCard["name"] });
    }

    //Action Card
    for (let i = 0; i < 3; i++) {
      Deck.push({ type: "Action", color, name: "Reverse" });
      Deck.push({ type: "Action", color, name: "Skip" });
      Deck.push({ type: "Action", color, name: "Skip All" });
      Deck.push({ type: "Action", color, name: "Draw 2" });
      Deck.push({ type: "Action", color, name: "Draw 4" });
      Deck.push({ type: "Action", color, name: "Discard All" });
    }
  });

  // Wild Card
  for (let i = 0; i < 8; i++) {
    Deck.push({ type: "Wild", color: "black", name: "Color Roulette" });
    Deck.push({ type: "Wild", color: "black", name: "Reverse Draw 4" });
  }

  for (let i = 0; i < 4; i++) {
    Deck.push({ type: "Wild", color: "black", name: "Draw 6" });
    Deck.push({ type: "Wild", color: "black", name: "Draw 10" });
  }

  return Deck;
};
