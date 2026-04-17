"use client";

import { Card as CardType, Status } from "@/types/card";
import Card from "./Card";
import { useDroppable } from "@dnd-kit/core";
interface ColumnProps {
  title: string;
  status: Status;
  cards: CardType[];
  moveCard: (id: string, status: Status) => void;
  deleteCard: (id: string) => void;
  updateCard: (id: string, data: Partial<CardType>) => void;
}

const Column = ({
  title,
  status,
  cards,
  moveCard,
  deleteCard,
  updateCard,
}: ColumnProps) => {
    const { setNodeRef } = useDroppable({
        id: status
    })

    const filteredCards = cards.filter((card) => card.status === status);

  return (
    <div className="bg-gray-100 p-4 rounded-xl min-h-[400px]">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      {filteredCards.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks here</p>
      ) : (
        <>
        <div className="space-y-3">
          {filteredCards.map((card) => (
            <Card
              key={card.id}
              card={card}
              moveCard={moveCard}
              deleteCard={deleteCard}
              updateCard={updateCard}
            />
          ))}
        </div>

        <div 
            ref={setNodeRef}
            className="bg-gray-100 p-4 rounded-xl min-h-[400px]"
        >
            Drop Here
        </div>
        </>
      )}
    </div>
  );
};

export default Column;