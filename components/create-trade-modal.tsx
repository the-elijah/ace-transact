'use client'

import { useState } from 'react'
import { X, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface CreateTradeModalProps {
  isOpen: boolean
  onClose: () => void
  sellerName?: string
  fromToken?: string
  toToken?: string
  exchangeRate?: string
}

type TradeStep = 'review' | 'confirm' | 'payment' | 'completed'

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

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="bg-slate-800 border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 sticky top-0 bg-slate-800">
          <div>
            <h2 className="text-2xl font-bold text-white">Initiate P2P Trade</h2>
            <p className="text-sm text-slate-400 mt-1">Trading with {sellerName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          {(['review', 'confirm', 'payment', 'completed'] as const).map((s, idx, arr) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                step === s ? 'bg-emerald-600 text-white' :
                arr.indexOf(s) < arr.indexOf(step) ? 'bg-emerald-600 text-white' :
                'bg-slate-700 text-slate-400'
              }`}>
                {arr.indexOf(s) < arr.indexOf(step) ? '✓' : idx + 1}
              </div>
              <span className="text-xs text-slate-400 ml-2">{s.charAt(0).toUpperCase() + s.slice(1)}</span>
              {idx < arr.length - 1 && <div className="flex-1 h-1 mx-2 bg-slate-700" />}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'review' && (
            <div className="space-y-6">
              <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
                <h3 className="font-semibold text-white mb-6">Trade Details</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">Amount to Send ({fromToken})</label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="bg-slate-800 border-slate-600 text-white text-lg h-12 font-semibold"
                    />
                    <p className="text-xs text-slate-500 mt-2">Available: 2.5432 {fromToken}</p>
                  </div>

                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-2">You will receive</p>
                    <p className="text-2xl font-bold text-emerald-400">{toAmount} {toToken}</p>
                    <p className="text-xs text-slate-500 mt-2">Rate: 1 {fromToken} = {exchangeRate} {toToken}</p>
                  </div>

                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white"
                    >
                      <option>Bank Transfer</option>
                      <option>PayPal</option>
                      <option>Credit Card</option>
                    </select>
                  </div>
                </div>

                {/* Fee Info */}
                <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4 mb-6">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-blue-100 text-sm">Fee Breakdown</p>
                      <div className="text-xs text-blue-200 mt-2 space-y-1">
                        <p>Trading Fee (0.5%): {(parseFloat(amount) * 0.005).toFixed(6)} {fromToken}</p>
                        <p>Escrow Lock: Included</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 mb-6">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-slate-600"
                  />
                  <label htmlFor="terms" className="text-xs text-slate-400">
                    I agree to the trade terms: I will complete this trade within 30 minutes. Failure to do so will result in automatic cancellation and potential account restrictions.
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1 border-slate-600 text-slate-300">
                  Cancel
                </Button>
                <Button
                  onClick={() => setStep('confirm')}
                  disabled={!termsAccepted || !amount || parseFloat(amount) <= 0}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div className="space-y-6">
              <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4 flex gap-3 mb-6">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-100 text-sm">Escrow Lock Initiated</p>
                  <p className="text-xs text-amber-200 mt-1">Your {amount} {fromToken} will be locked in escrow until the trade completes or times out (30 minutes).</p>
                </div>
              </div>

              <Card className="bg-slate-700 border-slate-600 p-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sending</span>
                    <span className="font-semibold text-white">{amount} {fromToken}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Receiving</span>
                    <span className="font-semibold text-emerald-400">{toAmount} {toToken}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Method</span>
                    <span className="font-semibold text-white">{paymentMethod}</span>
                  </div>
                  <div className="h-px bg-slate-600" />
                  <div className="flex justify-between">
                    <span className="text-slate-400">Fee</span>
                    <span className="font-semibold text-white">{(parseFloat(amount) * 0.005).toFixed(6)} {fromToken}</span>
                  </div>
                </div>
              </Card>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep('review')} className="flex-1 border-slate-600 text-slate-300">
                  Back
                </Button>
                <Button
                  onClick={() => setStep('payment')}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                >
                  Confirm & Lock Escrow
                </Button>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-6">
                <p className="font-semibold text-blue-100 mb-4">Bank Transfer Instructions</p>
                <div className="bg-slate-900 rounded-lg p-4 space-y-3 text-sm text-slate-300 font-mono">
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Bank Name</p>
                    <p>First National Bank</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Account Number</p>
                    <p>****1234 <button className="ml-2 text-blue-400 hover:underline text-xs">Copy</button></p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Routing Number</p>
                    <p>021000021 <button className="ml-2 text-blue-400 hover:underline text-xs">Copy</button></p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Amount</p>
                    <p>${toAmount}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Reference</p>
                    <p>ACE-TRD-0123456789 <button className="ml-2 text-blue-400 hover:underline text-xs">Copy</button></p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-6 border border-slate-700">
                <p className="font-semibold text-white mb-4">Confirm Payment Sent</p>
                <p className="text-sm text-slate-400 mb-4">Once you click below, the seller will be notified and can release your {toAmount} {toToken}.</p>
                <Button
                  onClick={() => setStep('completed')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mb-3"
                >
                  Mark as Paid
                </Button>
                <p className="text-xs text-slate-500 text-center">Trade expires in <span className="font-semibold">30 mins</span></p>
              </div>
            </div>
          )}

          {step === 'completed' && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Trade Initiated!</h3>
                <p className="text-slate-400">Your trade is now live. The seller has been notified and will release your tokens shortly.</p>
              </div>

              <Card className="bg-slate-700 border-slate-600 p-4 text-left">
                <div className="space-y-2 text-sm">
                  <p><span className="text-slate-400">Trade ID:</span> <span className="text-white font-mono">0x1234...5678</span></p>
                  <p><span className="text-slate-400">Status:</span> <Badge className="bg-blue-500/20 text-blue-300 border-0 ml-2">Waiting for Payment</Badge></p>
                  <p><span className="text-slate-400">Expires:</span> <span className="text-white">in 29 mins 45 secs</span></p>
                </div>
              </Card>

              <Button onClick={onClose} className="w-full bg-slate-700 hover:bg-slate-600">
                Done
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
