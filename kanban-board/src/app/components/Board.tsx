"use client";

import { useCard } from '@/hooks/useCards';
import Column from './Column';
import { Status } from '@/types/card';
import CardForm from './CardForm';

import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core'

const columns: { title:string, status:Status }[] =[
    { title: "Pending", status: "PENDING"},
    { title: "In Progress", status: "IN_PROGRESS"},
    { title: "Completed", status: "COMPLETED"},
] 

const Board = ()=> {
    const {
         addCard,
         clearCards,
         getCardByStatus,
         moveCard,
         removeCard,
         updateCard,
         loading,
         cards
    } = useCard()

    const handleDragEnd = (event:DragEndEvent)=> {
        const { active, over } = event;

        if(!over) return;

        const cardId = active.id as string;
        const newStatus = over.id as Status;

        moveCard(cardId, newStatus);
    }

    if(loading) {
        return <p className='text-3xl text-center mt-10'>Loading...</p>
    }

    return (
        <div>
            <CardForm addCard={addCard} />
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

            {columns.map((col)=> (
                <Column
                    key={col.title}
                    cards={cards}
                    deleteCard={removeCard}
                    moveCard={moveCard}
                    updateCard={updateCard}
                    status={col.status}
                    title={col.title}
                />
            ))}
            </div>
                
            </DndContext>
        </div>
    )
}

export default Board;