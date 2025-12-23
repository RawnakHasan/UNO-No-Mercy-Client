import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { generateDeck } from "@/types/game/DeckBuilder";
import { useState } from "react";
import "./DeckVisualizer.css";

const DeckVisualizer = () => {
  const Deck = generateDeck();
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <span className="text-2xl font-medium">Show Flipped Cards</span>
          <Switch onClick={() => setIsFlipped(!isFlipped)} />
        </label>
      </div>
      {/* Card Grid */}
      <div className="grid grid-cols-8 gap-2">
        {Deck.map((card, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader>
              <CardTitle className="text-center text-sm">
                {card.type === "Wild"
                  ? `${card.type} ${card.name}`
                  : `${card.color} ${card.name}`}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center p-2">
              <div className="flip-card w-full aspect-2/3">
                <div
                  className={`flip-card-inner ${isFlipped ? "flipped" : ""}`}
                >
                  {/* Front (actual card) */}
                  <div className="flip-card-front">
                    {card.type === "Wild" ? (
                      <img
                        src={`/Cards/${card.type} ${card.name}.svg`}
                        alt={`${card.type} ${card.name}`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <img
                        src={`/Cards/${card.color} ${card.name}.svg`}
                        alt={`${card.color} ${card.name}`}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  {/* Back */}
                  <div className="flip-card-back">
                    <img
                      src="/Cards/Back.svg"
                      alt="Card back"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DeckVisualizer;
