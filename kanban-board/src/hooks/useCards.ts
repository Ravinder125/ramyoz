"use client";

import { Card, Status } from '@/types/card';
import { useEffect, useState } from 'react'

const  STORAGE_KEY = "kanban_cards"

export const useCard = ()=> {
    const [cards, setCards] = useState<Card[]>([])
    const [loading, setLoading]  = useState<boolean>(true);


    // Load from localStorage
    useEffect(()=> {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if(stored) {
                setCards(JSON.parse(stored));
            }

        } catch (error) {
            console.error("Failed to load cards", error)            
        }finally {
            setLoading(false)
        }

    }, [])

    useEffect(()=> {
        if(!loading) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
        }
    },[cards, loading])

    const addCard = (card:Card)=> {
        setCards((prev)=> ([card, ...prev]))
    }

    const updateCard = (id:string, updated: Partial<Card>)=> {
        setCards((prev)=>
             prev.map(card=> {
                console.log(card.id === id )
                 return card.id === id? { ...card, ...updated } : card
             }
        ))
    }

    const removeCard = (id:string)=> {
        setCards((prev)=> 
            prev.filter(prev=>  prev.id !== id))
    }

    const clearCards = ()=> {
        setCards([])
    }

    const moveCard = (id:string, status:Status)=> {
        updateCard(id, { status })
    }

    const getCardByStatus = (status:Status)=> {
       return cards.filter((card)=> card.status === status)
    }

    return {
        addCard, 
        clearCards,
        getCardByStatus,
        moveCard,
        updateCard,
        removeCard,
        loading,
        cards
    }

}