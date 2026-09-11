'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import { AceCard, Field, PillButton, Tag } from '@/components/ace-ui'

interface CreateTradeModalProps {
  isOpen: boolean
  onClose: () => void
  sellerName?: string
  fromToken?: string
  toToken?: string
  exchangeRate?: string
}

type TradeStep = 'review' | 'confirm' | 'payment' | 'completed'

const STEPS: TradeStep[] = ['review', 'confirm', 'payment', 'completed']

export function CreateTradeModal({
  isOpen,
  onClose,
  sellerName = 'CryptoTrader_001',
  fromToken = 'ETH',
  toToken = 'USDT',
  exchangeRate = '2543.21',
}: CreateTradeModalProps) {
  const [step, setStep] = useState<TradeStep>('review')
  const [amount, setAmount] = useState('1')
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer')
  const [termsAccepted, setTermsAccepted] = useState(false)

  if (!isOpen) return null

  const toAmount = (parseFloat(amount || '0') * parseFloat(exchangeRate || '1')).toFixed(2)
  const currentIndex = STEPS.indexOf(step)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1310]/60 p-4 backdrop-blur-sm">
      <AceCard className="max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="ace-section-title text-xl">Initiate P2P Trade</h2>
            <p className="mt-1 text-sm text-[#7a675c]">Trading with {sellerName}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-[#7a675c] transition hover:text-[#1c1310]">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Progress */}
        <div className="mt-6 flex items-center gap-2">
          {STEPS.map((s, idx) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  idx <= currentIndex ? 'bg-[#8c6f58] text-[#fff7f0]' : 'bg-[#f0e2d3] text-[#7a675c]'
                }`}
              >
                {idx < currentIndex ? '✓' : idx + 1}
              </span>
              <span className="hidden text-xs font-semibold text-[#7a675c] sm:inline">
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </span>
              {idx < STEPS.length - 1 && <span className="h-1 flex-1 rounded-full bg-[#f0e2d3]" />}
            </div>
          ))}
        </div>

        {/* Review */}
        {step === 'review' && (
          <div className="mt-6 space-y-5">
            <div className="rounded-[22px] bg-[#faf2ea] p-5">
              <h3 className="text-sm font-bold text-[#1c1310]">Trade details</h3>
              <div className="mt-4 space-y-4">
                <Field label={`Amount to send (${fromToken})`} hint={`Available: 2.5432 ${fromToken}`}>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="ace-field"
                  />
                </Field>

                <div className="rounded-[18px] bg-white p-4">
                  <p className="ace-label">You will receive</p>
                  <p className="mt-1 text-2xl font-bold text-[#6f5541]">
                    {toAmount} {toToken}
                  </p>
                  <p className="mt-1 text-xs text-[#7a675c]">
                    Rate: 1 {fromToken} = {exchangeRate} {toToken}
                  </p>
                </div>

                <Field label="Payment method">
                  <select className="ace-field" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <option>Bank Transfer</option>
                    <option>PayPal</option>
                    <option>Credit Card</option>
                  </select>
                </Field>
              </div>
            </div>

            <div className="flex gap-3 rounded-[22px] bg-[#f0e2d3] p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6f5541]" />
              <div>
                <p className="text-sm font-bold text-[#4a3a32]">Fee breakdown</p>
                <p className="mt-1 text-xs text-[#4a3a32]/80">
                  Trading fee (0.5%): {(parseFloat(amount || '0') * 0.005).toFixed(6)} {fromToken} · Escrow lock included
                </p>
              </div>
            </div>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#d2b48c]"
              />
              <span className="text-xs text-[#7a675c]">
                I agree to complete this trade within 30 minutes. Failure to do so will result in automatic cancellation and
                potential account restrictions.
              </span>
            </label>

            <div className="flex gap-3">
              <PillButton onClick={onClose} className="ace-btn-soft flex-1">
                Cancel
              </PillButton>
              <PillButton
                onClick={() => setStep('confirm')}
                disabled={!termsAccepted || !amount || parseFloat(amount) <= 0}
                className="flex-1"
              >
                Continue
              </PillButton>
            </div>
          </div>
        )}

        {/* Confirm */}
        {step === 'confirm' && (
          <div className="mt-6 space-y-5">
            <div className="flex gap-3 rounded-[22px] bg-[#fdf3e2] p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b8811f]" />
              <div>
                <p className="text-sm font-bold text-[#4a3a32]">Escrow lock initiated</p>
                <p className="mt-1 text-xs text-[#4a3a32]/80">
                  Your {amount} {fromToken} will be locked in escrow until the trade completes or times out (30 minutes).
                </p>
              </div>
            </div>

            <div className="rounded-[22px] bg-[#faf2ea] p-5">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#7a675c]">Sending</span>
                  <span className="font-bold text-[#1c1310]">
                    {amount} {fromToken}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7a675c]">Receiving</span>
                  <span className="font-bold text-[#6f5541]">
                    {toAmount} {toToken}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7a675c]">Payment method</span>
                  <span className="font-bold text-[#1c1310]">{paymentMethod}</span>
                </div>
                <div className="ace-divider" />
                <div className="flex justify-between">
                  <span className="text-[#7a675c]">Fee</span>
                  <span className="font-bold text-[#1c1310]">
                    {(parseFloat(amount || '0') * 0.005).toFixed(6)} {fromToken}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <PillButton onClick={() => setStep('review')} className="ace-btn-soft flex-1">
                Back
              </PillButton>
              <PillButton onClick={() => setStep('payment')} className="flex-1">
                Confirm &amp; lock escrow
              </PillButton>
            </div>
          </div>
        )}

        {/* Payment */}
        {step === 'payment' && (
          <div className="mt-6 space-y-5">
            <div className="rounded-[22px] bg-[#f0e2d3] p-5">
              <p className="text-sm font-bold text-[#4a3a32]">Bank transfer instructions</p>
              <div className="mt-4 space-y-3 rounded-[18px] bg-white p-4 font-mono text-sm">
                {[
                  { label: 'Bank name', value: 'First National Bank' },
                  { label: 'Account number', value: '****1234' },
                  { label: 'Routing number', value: '021000021' },
                  { label: 'Amount', value: `$${toAmount}` },
                  { label: 'Reference', value: 'ACE-TRD-0123456789' },
                ].map((row) => (
                  <div key={row.label}>
                    <p className="ace-label">{row.label}</p>
                    <p className="mt-0.5 font-semibold text-[#1c1310]">{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] bg-[#faf2ea] p-5">
              <p className="text-sm font-bold text-[#1c1310]">Confirm payment sent</p>
              <p className="mt-2 text-sm text-[#7a675c]">
                Once you continue, the seller is notified and can release your {toAmount} {toToken}.
              </p>
              <PillButton onClick={() => setStep('completed')} className="mt-4 w-full">
                Mark as paid
              </PillButton>
              <p className="mt-3 text-center text-xs text-[#7a675c]">
                Trade expires in <span className="font-bold">30 mins</span>
              </p>
            </div>
          </div>
        )}

        {/* Completed */}
        {step === 'completed' && (
          <div className="mt-6 space-y-5 text-center">
            <div className="flex justify-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#dceade] text-[#3f7a55]">
                <CheckCircle2 className="h-8 w-8" />
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1c1310]">Trade initiated</h3>
              <p className="mt-2 text-sm text-[#7a675c]">
                Your trade is now live. The seller has been notified and will release your tokens shortly.
              </p>
            </div>

            <div className="space-y-3 rounded-[22px] bg-[#faf2ea] p-5 text-left text-sm">
              <p>
                <span className="text-[#7a675c]">Trade ID:</span>{' '}
                <span className="font-mono font-semibold text-[#1c1310]">0x1234...5678</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#7a675c]">Status:</span> <Tag tone="clay">Waiting for payment</Tag>
              </p>
              <p>
                <span className="text-[#7a675c]">Expires:</span>{' '}
                <span className="font-semibold text-[#1c1310]">in 29 mins 45 secs</span>
              </p>
            </div>

            <PillButton onClick={onClose} className="ace-btn-soft w-full">
              Done
            </PillButton>
          </div>
        )}
      </AceCard>
    </div>
  )
}
