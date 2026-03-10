'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { CLIENTS, QUOTES, Client, Quote, CURRENT_USER } from '@/lib/mock-data'

type DataContextType = {
  clients: Client[]
  quotes: Quote[]
  addClient: (data: { name: string; phone: string; email: string; source: string; notes: string }) => void
  addQuote: (data: {
    client_id: string; destination: string; travel_date: string; return_date: string;
    num_passengers: string; amount: string; notes: string;
  }) => void
  updateQuoteStatus: (id: string, status: Quote['status']) => void
}

const DataContext = createContext<DataContextType | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>(CLIENTS)
  const [quotes, setQuotes] = useState<Quote[]>(QUOTES)

  function addClient(data: { name: string; phone: string; email: string; source: string; notes: string }) {
    if (!data.name.trim()) return
    const newClient: Client = {
      id: `c${Date.now()}`,
      full_name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      source: data.source as Client['source'],
      notes: data.notes.trim(),
      created_at: new Date().toISOString().split('T')[0],
      created_by: CURRENT_USER.id,
    }
    setClients((prev) => [...prev, newClient])
  }

  function addQuote(data: {
    client_id: string; destination: string; travel_date: string; return_date: string;
    num_passengers: string; amount: string; notes: string;
  }) {
    if (!data.client_id || !data.destination.trim()) return
    const today = new Date()
    const followUp = new Date(today)
    followUp.setDate(today.getDate() + 2)
    const newQuote: Quote = {
      id: `q${Date.now()}`,
      client_id: data.client_id,
      destination: data.destination.trim(),
      travel_date: data.travel_date,
      return_date: data.return_date,
      num_passengers: parseInt(data.num_passengers) || 1,
      amount: parseFloat(data.amount) || 0,
      status: 'pendiente',
      notes: data.notes.trim(),
      follow_up_date: followUp.toISOString().split('T')[0],
      created_at: today.toISOString().split('T')[0],
      created_by: CURRENT_USER.id,
    }
    setQuotes((prev) => [...prev, newQuote])
  }

  function updateQuoteStatus(id: string, status: Quote['status']) {
    setQuotes((prev) => prev.map((q) => q.id === id ? { ...q, status } : q))
  }

  return (
    <DataContext.Provider value={{ clients, quotes, addClient, addQuote, updateQuoteStatus }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
