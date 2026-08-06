'use client'

import { ArrowDownLeft, ArrowUpRight, ExternalLink, TrendingUp, Zap } from 'lucide-react'
import { Card } from '@/components/ui/card'

type Transaction = { id: string; type: 'send' | 'receive' | 'swap' | 'trade'; from: string; to: string; amount: string; token: string; status: 'completed' | 'pending' | 'failed'; timestamp: Date; hash?: string }
const TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'swap', from: 'ETH', to: 'USDT', amount: '2.543', token: 'ETH', status: 'completed', timestamp: new Date(Date.now() - 3600000), hash: '0x1234…5678' },
  { id: '2', type: 'send', from: 'You', to: '0xabcd…ef01', amount: '0.5', token: 'ETH', status: 'completed', timestamp: new Date(Date.now() - 7200000), hash: '0x9876…5432' },
  { id: '3', type: 'receive', from: '0x2468…1357', to: 'You', amount: '1.2', token: 'ETH', status: 'completed', timestamp: new Date(Date.now() - 86400000), hash: '0xfedc…ba98' },
]
function icon(type: Transaction['type']) { const cls = 'size-4'; if (type === 'send') return <ArrowUpRight className={`${cls} text-destructive`} />; if (type === 'receive') return <ArrowDownLeft className={`${cls} text-brand`} />; if (type === 'swap') return <Zap className={`${cls} text-brand`} />; return <TrendingUp className={`${cls} text-brand`} /> }
function time(date: Date) { const hours = Math.floor((Date.now() - date.getTime()) / 3600000); return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago` }
export function TransactionHistory() { return <Card className="border-border/60 bg-card p-4"><div className="mb-4 flex items-center justify-between"><h2 className="text-base font-semibold">Recent activity</h2><a href="#" className="flex items-center gap-1 text-xs text-brand">View all <ExternalLink className="size-3" /></a></div><div className="flex flex-col gap-1">{TRANSACTIONS.map((tx) => <div key={tx.id} className="flex items-center gap-3 rounded-xl px-1 py-3"><span className="flex size-9 items-center justify-center rounded-xl bg-secondary">{icon(tx.type)}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{tx.type === 'send' ? `Sent ${tx.amount} ${tx.token}` : tx.type === 'receive' ? `Received ${tx.amount} ${tx.token}` : `Swapped ${tx.from} to ${tx.to}`}</p><p className="mt-0.5 text-xs text-muted-foreground">{time(tx.timestamp)} · {tx.hash || 'P2P trade'}</p></div><p className={`text-sm font-semibold ${tx.type === 'send' ? 'text-destructive' : 'text-brand'}`}>{tx.type === 'send' ? '-' : '+'}{tx.amount}</p></div>)}</div></Card> }
