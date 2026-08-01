'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, MessageCircle, Paperclip, Send, User, FileText, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

interface Dispute {
  id: string
  tradeId: string
  reportedBy: string
  reporterAvatar: string
  status: 'open' | 'investigating' | 'resolved' | 'closed'
  reason: string
  description: string
  amount: string
  token: string
  createdAt: Date
  messages: Array<{
    id: string
    sender: string
    senderRole: 'user' | 'admin'
    content: string
    timestamp: Date
    attachments?: string[]
  }>
  evidence: string[]
}

const MOCK_DISPUTES: Dispute[] = [
  {
    id: 'disp-001',
    tradeId: 'trade-123',
    reportedBy: 'john_doe',
    reporterAvatar: 'J',
    status: 'investigating',
    reason: 'Non-delivery of tokens',
    description: 'Seller promised to send 2 ETH but never released the tokens after I completed the payment.',
    amount: '2',
    token: 'ETH',
    createdAt: new Date(Date.now() - 3600000),
    messages: [
      {
        id: 'm1',
        sender: 'john_doe',
        senderRole: 'user',
        content: 'I sent the payment 2 hours ago but still haven\'t received the tokens. This is unacceptable!',
        timestamp: new Date(Date.now() - 3500000),
      },
      {
        id: 'm2',
        sender: 'Admin Support',
        senderRole: 'admin',
        content: 'We\'re investigating this matter. Can you please provide proof of payment?',
        timestamp: new Date(Date.now() - 3000000),
      },
    ],
    evidence: ['payment_proof_001.pdf', 'transaction_hash.txt'],
  },
  {
    id: 'disp-002',
    tradeId: 'trade-456',
    reportedBy: 'crypto_trader',
    reporterAvatar: 'C',
    status: 'open',
    reason: 'Incorrect amount received',
    description: 'Received 0.9 ETH instead of 1 ETH as agreed. The seller sent the wrong amount.',
    amount: '0.1',
    token: 'ETH',
    createdAt: new Date(Date.now() - 7200000),
    messages: [],
    evidence: [],
  },
]

interface DisputeResolutionProps {
  selectedDisputeId?: string
}

export function DisputeResolution({ selectedDisputeId }: DisputeResolutionProps) {
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(
    selectedDisputeId ? MOCK_DISPUTES.find(d => d.id === selectedDisputeId) || null : null
  )
  const [newMessage, setNewMessage] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'investigating' | 'resolved' | 'closed'>('open')

  const filteredDisputes = filterStatus === 'all'
    ? MOCK_DISPUTES
    : MOCK_DISPUTES.filter(d => d.status === filterStatus)

  const openCount = MOCK_DISPUTES.filter(d => d.status === 'open').length
  const investigatingCount = MOCK_DISPUTES.filter(d => d.status === 'investigating').length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* List */}
      <div className="lg:col-span-1 space-y-4">
        <Card className="bg-slate-800 border-slate-700 p-4">
          <div className="space-y-2">
            <div>
              <p className="text-sm text-slate-400">Open Disputes</p>
              <p className="text-2xl font-bold text-red-400">{openCount}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Investigating</p>
              <p className="text-2xl font-bold text-amber-400">{investigatingCount}</p>
            </div>
          </div>
        </Card>

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap">
          {(['open', 'investigating', 'resolved', 'closed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Disputes List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredDisputes.map((dispute) => (
            <Card
              key={dispute.id}
              className={`bg-slate-700 border-slate-600 p-4 cursor-pointer transition-colors ${
                selectedDispute?.id === dispute.id ? 'border-emerald-500 bg-slate-700/80' : 'hover:border-slate-500'
              }`}
              onClick={() => setSelectedDispute(dispute)}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {dispute.reporterAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">{dispute.reportedBy}</p>
                  <p className="text-xs text-slate-400 truncate">{dispute.reason}</p>
                  <Badge className={`mt-1 border-0 text-xs ${
                    dispute.status === 'open' ? 'bg-red-500/20 text-red-300' :
                    dispute.status === 'investigating' ? 'bg-amber-500/20 text-amber-300' :
                    dispute.status === 'resolved' ? 'bg-emerald-500/20 text-emerald-300' :
                    'bg-slate-600 text-slate-300'
                  }`}>
                    {dispute.status.charAt(0).toUpperCase() + dispute.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className="lg:col-span-2">
        {selectedDispute ? (
          <div className="space-y-4">
            {/* Header */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Dispute #{selectedDispute.id}</h3>
                  <p className="text-slate-400">{selectedDispute.reason}</p>
                </div>
                <Badge className={`border-0 ${
                  selectedDispute.status === 'open' ? 'bg-red-500/20 text-red-300' :
                  selectedDispute.status === 'investigating' ? 'bg-amber-500/20 text-amber-300' :
                  selectedDispute.status === 'resolved' ? 'bg-emerald-500/20 text-emerald-300' :
                  'bg-slate-600 text-slate-300'
                }`}>
                  {selectedDispute.status.charAt(0).toUpperCase() + selectedDispute.status.slice(1)}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
                <div>
                  <p className="text-sm text-slate-400">Reported By</p>
                  <p className="font-semibold text-white">{selectedDispute.reportedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Amount</p>
                  <p className="font-semibold text-white">{selectedDispute.amount} {selectedDispute.token}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Created</p>
                  <p className="font-semibold text-white">{selectedDispute.createdAt.toLocaleDateString()}</p>
                </div>
              </div>
            </Card>

            {/* Description */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h4 className="font-semibold text-white mb-3">Description</h4>
              <p className="text-slate-300">{selectedDispute.description}</p>
            </Card>

            {/* Evidence */}
            {selectedDispute.evidence.length > 0 && (
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Evidence
                </h4>
                <div className="space-y-2">
                  {selectedDispute.evidence.map((evidence, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      className="w-full justify-start border-slate-600 text-slate-300 gap-2"
                    >
                      <Paperclip className="w-4 h-4" />
                      {evidence}
                    </Button>
                  ))}
                </div>
              </Card>
            )}

            {/* Messages */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Communication
              </h4>
              <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
                {selectedDispute.messages.length === 0 ? (
                  <p className="text-slate-400 text-sm">No messages yet</p>
                ) : (
                  selectedDispute.messages.map((message) => (
                    <div key={message.id} className={`flex gap-3 ${message.senderRole === 'admin' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${
                        message.senderRole === 'admin' ? 'bg-emerald-600' : 'bg-blue-600'
                      }`}>
                        {message.senderRole === 'admin' ? 'A' : message.sender.charAt(0).toUpperCase()}
                      </div>
                      <div className={message.senderRole === 'admin' ? 'text-right' : 'text-left'}>
                        <p className="text-xs text-slate-400 mb-1">{message.sender}</p>
                        <div className={`rounded-lg p-3 max-w-xs ${
                          message.senderRole === 'admin'
                            ? 'bg-emerald-500/20 border border-emerald-700'
                            : 'bg-slate-700 border border-slate-600'
                        }`}>
                          <p className="text-sm text-white">{message.content}</p>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{message.timestamp.toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Reply Input */}
              {selectedDispute.status !== 'closed' && (
                <div className="pt-4 border-t border-slate-700 flex gap-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Add a message..."
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700 gap-2 px-3"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </Card>

            {/* Actions */}
            {selectedDispute.status === 'investigating' && (
              <Card className="bg-slate-800 border-slate-700 p-6 flex gap-3">
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Approve Resolution
                </Button>
                <Button variant="outline" className="flex-1 border-slate-600 text-slate-300 gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Reject & Reopen
                </Button>
              </Card>
            )}
          </div>
        ) : (
          <Card className="bg-slate-800 border-slate-700 p-12 flex items-center justify-center h-96">
            <p className="text-slate-400">Select a dispute to view details</p>
          </Card>
        )}
      </div>
    </div>
  )
}
