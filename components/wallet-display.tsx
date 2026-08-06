'use client'

import { useState } from 'react'
import { Copy, Eye, EyeOff, Plus, RefreshCw, Send, Wallet } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface WalletDisplayProps { address: string; balance: string; tokenSymbol: string; sparklineData?: Array<{ time: string; value: number }> }

export function WalletDisplay({ address, balance, tokenSymbol, sparklineData }: WalletDisplayProps) {
  const [copied, setCopied] = useState(false)
  const [hidden, setHidden] = useState(false)
  const data = sparklineData || [2.4, 2.8, 2.5, 3.2, 3.5, 3.1, 3.8].map((value, i) => ({ time: String(i), value }))
  const copyToClipboard = () => { navigator.clipboard.writeText(address); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return <Card className="border-border/60 bg-card p-4">
    <div className="mb-5 flex items-center justify-between"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-brand/15 text-brand"><Wallet className="size-5" /></span><div><p className="text-sm font-semibold">Primary wallet</p><button onClick={copyToClipboard} className="flex items-center gap-1 text-xs text-muted-foreground"><code>{address.slice(0, 6)}…{address.slice(-4)}</code><Copy className="size-3" /></button>{copied && <p className="text-[10px] text-brand">Copied</p>}</div></div><Button variant="ghost" size="icon" className="size-8 text-muted-foreground"><RefreshCw className="size-3.5" /></Button></div>
    <div className="mb-2 flex items-end justify-between"><div><p className="text-xs text-muted-foreground">Balance</p><p className="mt-1 text-2xl font-semibold">{hidden ? '••••' : `${parseFloat(balance).toFixed(4)} ${tokenSymbol}`}</p></div><button onClick={() => setHidden(!hidden)} className="text-muted-foreground">{hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div>
    <p className="mb-3 text-xs text-brand">≈ ${hidden ? '••••' : (parseFloat(balance) * 2543.21).toFixed(2)} USD</p>
    <div className="mb-4 h-14"><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><Line type="monotone" dataKey="value" stroke="var(--brand)" dot={false} strokeWidth={2.5} /></LineChart></ResponsiveContainer></div>
    <div className="grid grid-cols-2 gap-2"><Button className="h-10 rounded-xl bg-brand text-brand-foreground hover:bg-brand/90"><Send className="mr-2 size-3.5" />Send</Button><Button variant="secondary" className="h-10 rounded-xl"><Plus className="mr-2 size-3.5" />Receive</Button></div>
  </Card>
}
