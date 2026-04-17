"use client";

import { Card } from '@/types/card';
import { useState} from 'react';
import {v4 as uuidv4} from 'uuid';

type CardFormProps = {
    addCard: (card:Card)=>void;
}

const CardForm = ({ addCard }:CardFormProps)=> {
    const [title, setTitle] = useState<string>("")
    const [description, setDescription] = useState<string>("");
    const [showForm, setShowForm] = useState<boolean>(false);

    const handleSubmit = ()=> {
        // Validate
        if(!title.trim()) return;
        if(!description.trim()) return;

        // Create  
        const newCard:Card = {
            id:uuidv4(),
            title,
            description,
            createdAt: new Date().toISOString(),
            status: "PENDING"
        }

        addCard(newCard)

        // Reset
        setTitle("")
        setDescription("")
        setShowForm(false)
    }

    if(!showForm) {
        return (
            <button 
                onClick={()=> setShowForm(true)}
                className='bg-blue-500 text-white px-4 py-2 rounded mb-4'
            >
                + Add Task
            </button>
        )
    }

    return (
        <div className="bg-white p-4 rounded-lg shadow mb-4">
            <input
                className="w-full border p-2 rounded mb-2"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
      />

        <textarea
            className="w-full border p-2 rounded mb-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-2">
            <button
                onClick={handleSubmit}
                className="bg-green-500 text-white px-3 py-1 rounded"
            >
                Create
            </button>

            <button
                onClick={() => setShowForm(false)}
                className="text-gray-500"
            >
                Cancel
            </button>
        </div>
        </div>
  );
}

export default CardForm