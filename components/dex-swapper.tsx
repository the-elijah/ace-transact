'use client'

import { useState } from 'react'
import { ArrowDownUp, ChevronDown, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const TOKENS = [{ symbol: 'ETH', balance: '2.5432' }, { symbol: 'USDT', balance: '5234.82' }, { symbol: 'USDC', balance: '3821.45' }, { symbol: 'DAI', balance: '1523.10' }]

export function DexSwapper({ userBalance = '2.5432' }: { userBalance?: string }) {
  const [fromToken, setFromToken] = useState(TOKENS[0]); const [toToken, setToToken] = useState(TOKENS[1]); const [fromAmount, setFromAmount] = useState(''); const [toAmount, setToAmount] = useState(''); const [open, setOpen] = useState<'from' | 'to' | null>(null)
  const handleFrom = (value: string) => { setFromAmount(value); setToAmount((parseFloat(value || '0') * 2543.21).toFixed(6)) }
  const pick = (kind: 'from' | 'to', token: typeof TOKENS[number]) => { kind === 'from' ? setFromToken(token) : setToToken(token); setOpen(null) }
  return <Card className="border-border/60 bg-card p-4"><div className="mb-4 flex items-center justify-between"><div><p className="text-base font-semibold">Quick swap</p><p className="mt-1 text-xs text-muted-foreground">Trade tokens instantly</p></div><span className="flex size-9 items-center justify-center rounded-xl bg-brand/15 text-brand"><Zap className="size-4" /></span></div>
    <div className="rounded-2xl border border-border bg-background/50 p-3"><div className="mb-2 flex items-center justify-between"><span className="text-xs text-muted-foreground">You pay</span><span className="text-[11px] text-muted-foreground">Balance {userBalance}</span></div><div className="flex items-center gap-2"><Input type="number" placeholder="0.00" value={fromAmount} onChange={(e) => handleFrom(e.target.value)} className="h-10 border-0 bg-transparent p-0 text-xl shadow-none focus-visible:ring-0" /><TokenButton token={fromToken} open={open === 'from'} onClick={() => setOpen(open === 'from' ? null : 'from')} /><TokenMenu open={open === 'from'} onPick={(t) => pick('from', t)} /></div></div>
    <div className="relative z-10 -my-2 flex justify-center"><button className="flex size-9 items-center justify-center rounded-full border-4 border-card bg-secondary text-muted-foreground" onClick={() => { setFromToken(toToken); setToToken(fromToken); setFromAmount(toAmount); setToAmount(fromAmount) }} aria-label="Switch tokens"><ArrowDownUp className="size-3.5" /></button></div>
    <div className="rounded-2xl border border-border bg-background/50 p-3"><div className="mb-2 text-xs text-muted-foreground">You receive</div><div className="flex items-center gap-2"><div className="flex-1 text-xl font-medium">{toAmount || '0.00'}</div><TokenButton token={toToken} open={open === 'to'} onClick={() => setOpen(open === 'to' ? null : 'to')} /><TokenMenu open={open === 'to'} onPick={(t) => pick('to', t)} /></div></div>
    <div className="my-4 flex items-center justify-between text-xs text-muted-foreground"><span>Rate</span><span>1 {fromToken.symbol} = 2,543.21 {toToken.symbol}</span></div><Button className="h-11 w-full rounded-xl bg-brand font-semibold text-brand-foreground hover:bg-brand/90">Swap {fromToken.symbol} for {toToken.symbol}</Button>
  </Card>
}
function TokenButton({ token, open, onClick }: { token: typeof TOKENS[number]; open: boolean; onClick: () => void }) { return <button onClick={onClick} className={`flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold ${open ? 'bg-brand/15 text-brand' : 'bg-secondary'}`}>{token.symbol}<ChevronDown className="size-3.5" /></button> }
function TokenMenu({ open, onPick }: { open: boolean; onPick: (token: typeof TOKENS[number]) => void }) { if (!open) return null; return <div className="absolute right-4 z-20 mt-2 w-36 rounded-xl border border-border bg-popover p-1 shadow-xl">{TOKENS.map((token) => <button key={token.symbol} onClick={() => onPick(token)} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-accent"><span>{token.symbol}</span><span className="text-[10px] text-muted-foreground">{token.balance}</span></button>)}</div> }
