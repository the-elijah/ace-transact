'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, XCircle, FileText, Eye, ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface KYCRecord {
  id: string
  userId: string
  userName: string
  email: string
  status: 'pending' | 'approved' | 'rejected'
  submitDate: Date
  reviewedDate?: Date
  documents: {
    idDocument: string
    proofOfAddress: string
  }
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    nationality: string
  }
  rejectionReason?: string
}

const MOCK_KYC_RECORDS: KYCRecord[] = [
  {
    id: 'kyc-001',
    userId: 'user-123',
    userName: 'john_doe',
    email: 'john@example.com',
    status: 'pending',
    submitDate: new Date(Date.now() - 3600000),
    documents: {
      idDocument: 'https://example.com/id.pdf',
      proofOfAddress: 'https://example.com/address.pdf',
    },
    personalInfo: {
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1990-05-15',
      nationality: 'United States',
    },
  },
  {
    id: 'kyc-002',
    userId: 'user-124',
    userName: 'jane_smith',
    email: 'jane@example.com',
    status: 'pending',
    submitDate: new Date(Date.now() - 7200000),
    documents: {
      idDocument: 'https://example.com/id2.pdf',
      proofOfAddress: 'https://example.com/address2.pdf',
    },
    personalInfo: {
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1992-03-22',
      nationality: 'Canada',
    },
  },
  {
    id: 'kyc-003',
    userId: 'user-125',
    userName: 'crypto_trader',
    email: 'trader@example.com',
    status: 'approved',
    submitDate: new Date(Date.now() - 86400000),
    reviewedDate: new Date(Date.now() - 64800000),
    documents: {
      idDocument: 'https://example.com/id3.pdf',
      proofOfAddress: 'https://example.com/address3.pdf',
    },
    personalInfo: {
      firstName: 'Robert',
      lastName: 'Johnson',
      dateOfBirth: '1988-09-10',
      nationality: 'United Kingdom',
    },
  },
]

interface KYCVerificationProps {
  onSelectRecord?: (record: KYCRecord) => void
}

export function KYCVerification({ onSelectRecord }: KYCVerificationProps) {
  const [selectedRecord, setSelectedRecord] = useState<KYCRecord | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')

  const filteredRecords = filterStatus === 'all'
    ? MOCK_KYC_RECORDS
    : MOCK_KYC_RECORDS.filter(r => r.status === filterStatus)

  const pendingCount = MOCK_KYC_RECORDS.filter(r => r.status === 'pending').length
  const approvedCount = MOCK_KYC_RECORDS.filter(r => r.status === 'approved').length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Pending Reviews</p>
              <p className="text-3xl font-bold text-amber-400 mt-2">{pendingCount}</p>
            </div>
            <Clock className="w-8 h-8 text-amber-400 opacity-20" />
          </div>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Approved</p>
              <p className="text-3xl font-bold text-emerald-400 mt-2">{approvedCount}</p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-emerald-400 opacity-20" />
          </div>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Approval Rate</p>
              <p className="text-3xl font-bold text-blue-400 mt-2">94%</p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-blue-400 opacity-20" />
          </div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <Card className="bg-slate-800 border-slate-700 p-4">
        <div className="flex gap-2 flex-wrap">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg transition-colors font-medium text-sm ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </Card>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.map((record) => (
          <Card
            key={record.id}
            className="bg-slate-800 border-slate-700 p-6 hover:border-emerald-500/50 transition-colors cursor-pointer"
            onClick={() => {
              setSelectedRecord(record)
              onSelectRecord?.(record)
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* User Info */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                    {record.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{record.userName}</p>
                    <p className="text-sm text-slate-400">{record.email}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {record.personalInfo.firstName} {record.personalInfo.lastName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="text-sm">
                <p className="text-slate-400">DOB</p>
                <p className="text-white font-semibold">{record.personalInfo.dateOfBirth}</p>
                <p className="text-slate-400 mt-2">Nationality</p>
                <p className="text-white font-semibold text-sm">{record.personalInfo.nationality}</p>
              </div>

              {/* Dates */}
              <div className="text-sm">
                <p className="text-slate-400">Submitted</p>
                <p className="text-white font-semibold">{record.submitDate.toLocaleDateString()}</p>
                {record.reviewedDate && (
                  <>
                    <p className="text-slate-400 mt-2">Reviewed</p>
                    <p className="text-white font-semibold text-sm">{record.reviewedDate.toLocaleDateString()}</p>
                  </>
                )}
              </div>

              {/* Status & Actions */}
              <div className="flex flex-col items-end gap-2">
                <Badge className={`border-0 ${
                  record.status === 'pending' ? 'bg-amber-500/20 text-amber-300' :
                  record.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' :
                  'bg-red-500/20 text-red-300'
                }`}>
                  {record.status === 'pending' && <Clock className="w-3 h-3 mr-1 inline" />}
                  {record.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1 inline" />}
                  {record.status === 'rejected' && <XCircle className="w-3 h-3 mr-1 inline" />}
                  {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                </Badge>
                {record.status === 'pending' && (
                  <div className="flex gap-2 text-xs">
                    <Button size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300 gap-1 h-8">
                      <Eye className="w-3 h-3" />
                      Review
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Documents Link */}
            {record.status === 'pending' && (
              <div className="mt-4 pt-4 border-t border-slate-700 flex gap-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600 text-slate-300 gap-2"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <FileText className="w-4 h-4" />
                  View ID Document
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-slate-600 text-slate-300 gap-2"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                >
                  <FileText className="w-4 h-4" />
                  View Address Proof
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
