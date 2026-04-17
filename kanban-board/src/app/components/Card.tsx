"use client";

import { Card as CardType, Status } from '@/types/card';
import { useEffect, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

type CardProps = {
    card:CardType;
    moveCard:(id:string, status:Status)=> void; 
    deleteCard:(id:string)=> void; 
    updateCard:(id:string, data: Partial<CardType>)=> void; 
}

const Card = ({card, deleteCard,moveCard,updateCard}: CardProps) => {
    const [isEditing, setIsEditing] = useState<boolean>();
    const [title, setTitle] = useState<string>(card.title)
    const [description, setDescription] = useState<string>(card.description);

    const handleSave = ()=> {
        updateCard(card.id, {title, description});
        setIsEditing(false)
    };

    const nextStatusMap: Record<Status, Status | null>= {
        PENDING: "IN_PROGRESS",
        IN_PROGRESS: "COMPLETED",
        COMPLETED: null,
    }

    const nextStatus = nextStatusMap[card.status];

    const {
         attributes,
         listeners,
         setNodeRef,
         transform
    } = useDraggable({
        id: card.id
    })

    const style = {
        transform: CSS.Translate.toString(transform)
    }

    useEffect(()=> {
        console.log(card)
    },[card.status])
  return (
    <div className='bg-white p-3 rounded-lg shadow-sm border'>
        {isEditing
        ? (
            <div className='space-y-1 mb-3'>
                <input type="text"
                    className='w-full border p-2 rounded text-sm'
                    value={title}
                    onChange={(e)=> setTitle(e.target.value)}
                 />

                 <textarea 
                 className='w-full border p-2 rounded text-sm'
                    name="description"
                    id="description"
                    value={description}
                    onChange={(e)=> setDescription(e.target.value)}
                   />

                   <div className='flex gap-2'>
                        <button 
                            onClick={handleSave}
                            className='text-sm bg-blue-500 text-white px-2 py-1 rounded'
                        >
                            Save
                        </button>
                        <button 
                            onClick={()=> setIsEditing(false)}
                            className='text-sm  text-gray-500 px-2 py-1 rounded'
                        >
                            Cancel
                        </button>
                        
                   </div>
            </div>
        )
    : (
        <>
            <h3 className='font-semibold'>{card.title}</h3>
            <p className='text-sm tex-gray-600'>{card.description}</p>

            <div className='flex justify-between flex-col gap-2 mt-3 mb-5'>
                <div className='flex gap-2'>
                    {nextStatus && (
                        <button
                        onClick={()=>moveCard(card.id, nextStatus)}
                        className='text-xs bg-green-500 text-white px-2 py-1 rounded'
                        >
                            Move →
                        </button>
                    )}

                    <button
                        onClick={()=> setIsEditing(true)}
                        className='text-xs bg-yellow-400 px-2 py-1 rounded'
                     >
                        Edit
                    </button>
                </div>

                <button
                    onClick={()=> {
                        if(confirm("Are you sure")){
                            deleteCard(card.id)
                        }
                    }}
                    className='text-xs bg-red-500 text-white px-2 py-1 rounded'
                    >
                        Delete
                    </button>
            </div>
        </>
    )}
    <div 
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className='bg-white p-2 rounded-lg shadow-sm border cursor-grab text-center hover:shadow-lg'
    >
        Drag me
        </div>
    </div>
  )
}

export default Card