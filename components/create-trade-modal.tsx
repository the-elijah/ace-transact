'use client'

import { useState } from 'react'
import { X, AlertCircle, CheckCircle2 } from 'lucide-react'
import { PillButton, Tag } from '@/components/ace-ui'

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

  const toAmount = (parseFloat(amount) * parseFloat(exchangeRate || '1')).toFixed(2)

  const fieldClass =
    'h-12 w-full rounded-2xl border-0 bg-[#faf2ea] px-4 text-sm font-semibold text-[#1c1310] outline-none focus:ring-2 focus:ring-[#8c6f58]/40'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f0a04]/70 p-4 backdrop-blur-sm">
      <div className="ace-card max-h-[90vh] w-full max-w-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between gap-4 rounded-t-[28px] bg-white p-6">
          <div>
            <h2 className="text-xl font-bold text-[#1c1310]">Initiate P2P trade</h2>
            <p className="mt-1 text-sm text-[#7a675c]">Trading with {sellerName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#faf2ea] text-[#7a675c] transition hover:text-[#1c1310]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 px-6 pb-4">
          {STEPS.map((s, idx) => {
            const done = STEPS.indexOf(step) > idx
            const current = step === s
            return (
              <div key={s} className="flex flex-1 items-center gap-2">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    done || current ? 'bg-[#8c6f58] text-[#fff7f0]' : 'bg-[#f3e7dc] text-[#7a675c]'
                  }`}
                >
                  {done ? '✓' : idx + 1}
                </span>
                <span
                  className={`hidden text-xs font-semibold sm:block ${
                    current ? 'text-[#1c1310]' : 'text-[#7a675c]'
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </span>
                {idx < STEPS.length - 1 && <span className="h-0.5 flex-1 rounded bg-[#f3e7dc]" />}
              </div>
            )
          })}
        </div>

        <div className="px-6 pb-6">
          {step === 'review' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-[#faf2ea] p-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                    Amount to send ({fromToken})
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className={fieldClass}
                  />
                  <span className="mt-2 block text-xs text-[#7a675c]">
                    Available: 2.5432 {fromToken}
                  </span>
                </label>

                <div className="mt-4 rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                    You will receive
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#1c1310]">
                    {toAmount} {toToken}
                  </p>
                  <p className="mt-1 text-xs text-[#7a675c]">
                    Rate: 1 {fromToken} = {exchangeRate} {toToken}
                  </p>
                </div>

                <label className="mt-4 block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                    Payment method
                  </span>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className={`${fieldClass} appearance-none`}
                  >
                    <option>Bank Transfer</option>
                    <option>PayPal</option>
                    <option>Credit Card</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-3 rounded-3xl bg-[#f3e7dc] p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8c6f58]" />
                <div className="text-sm text-[#4a3a32]">
                  <p className="font-semibold">Fee breakdown</p>
                  <p className="mt-1 text-xs">
                    Trading fee (0.5%): {(parseFloat(amount || '0') * 0.005).toFixed(6)} {fromToken}
                  </p>
                  <p className="text-xs">Escrow lock: included</p>
                </div>
              </div>

              <label className="flex items-start gap-3 text-xs text-[#7a675c]">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-[#8c6f58]"
                />
                I agree to the trade terms: I will complete this trade within 30 minutes. Failure to
                do so will result in automatic cancellation and potential account restrictions.
              </label>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-full bg-[#f3e7dc] py-3 text-sm font-semibold text-[#4a3a32] transition hover:bg-[#f6ece3]"
                >
                  Cancel
                </button>
                <PillButton
                  className="flex-1 py-3"
                  onClick={() => setStep('confirm')}
                  disabled={!termsAccepted || !amount || parseFloat(amount) <= 0}
                >
                  Continue
                </PillButton>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div className="space-y-5">
              <div className="flex gap-3 rounded-3xl bg-[#fdf3e2] p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b8811f]" />
                <div className="text-sm text-[#4a3a32]">
                  <p className="font-semibold">Escrow lock initiated</p>
                  <p className="mt-1 text-xs">
                    Your {amount} {fromToken} will be locked in escrow until the trade completes or
                    times out (30 minutes).
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#faf2ea] p-5 text-sm">
                {[
                  ['Sending', `${amount} ${fromToken}`],
                  ['Receiving', `${toAmount} ${toToken}`],
                  ['Payment method', paymentMethod],
                  ['Fee', `${(parseFloat(amount || '0') * 0.005).toFixed(6)} ${fromToken}`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-1.5">
                    <span className="text-[#7a675c]">{label}</span>
                    <span className="font-semibold text-[#1c1310]">{value}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('review')}
                  className="flex-1 rounded-full bg-[#f3e7dc] py-3 text-sm font-semibold text-[#4a3a32] transition hover:bg-[#f6ece3]"
                >
                  Back
                </button>
                <PillButton className="flex-1 py-3" onClick={() => setStep('payment')}>
                  Confirm &amp; lock escrow
                </PillButton>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-[#faf2ea] p-5">
                <p className="font-semibold text-[#1c1310]">Bank transfer instructions</p>
                <div className="mt-4 space-y-3 text-sm">
                  {[
                    ['Bank name', 'First National Bank', false],
                    ['Account number', '****1234', true],
                    ['Routing number', '021000021', true],
                    ['Amount', `$${toAmount}`, false],
                    ['Reference', 'ACE-TRD-0123456789', true],
                  ].map(([label, value, copyable]) => (
                    <div key={label as string} className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#7a675c]">{label}</span>
                      <span className="flex items-center gap-2 font-mono text-[#1c1310]">
                        {value}
                        {copyable && (
                          <button type="button" className="text-xs font-sans text-[#6f5541] hover:underline">
                            Copy
                          </button>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#faf2ea] p-5">
                <p className="font-semibold text-[#1c1310]">Confirm payment sent</p>
                <p className="mt-1 text-sm text-[#7a675c]">
                  Once you confirm, the seller will be notified and can release your {toAmount}{' '}
                  {toToken}.
                </p>
                <PillButton className="mt-4 w-full py-3" onClick={() => setStep('completed')}>
                  Mark as paid
                </PillButton>
                <p className="mt-3 text-center text-xs text-[#7a675c]">
                  Trade expires in <span className="font-semibold text-[#1c1310]">30 mins</span>
                </p>
              </div>
            </div>
          )}

          {step === 'completed' && (
            <div className="space-y-5 text-center">
              <div className="flex justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f1ea]">
                  <CheckCircle2 className="h-8 w-8 text-[#3f7a55]" />
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1c1310]">Trade initiated</h3>
                <p className="mt-1 text-sm text-[#7a675c]">
                  Your trade is now live. The seller has been notified and will release your tokens
                  shortly.
                </p>
              </div>

              <div className="space-y-2 rounded-3xl bg-[#faf2ea] p-5 text-left text-sm">
                <p>
                  <span className="text-[#7a675c]">Trade ID: </span>
                  <span className="font-mono text-[#1c1310]">0x1234…5678</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-[#7a675c]">Status:</span>
                  <Tag>Waiting for payment</Tag>
                </p>
                <p>
                  <span className="text-[#7a675c]">Expires: </span>
                  <span className="text-[#1c1310]">in 29 mins 45 secs</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-[#f3e7dc] py-3 text-sm font-semibold text-[#4a3a32] transition hover:bg-[#f6ece3]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
