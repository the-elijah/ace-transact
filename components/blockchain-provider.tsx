'use client'

import { createContext, useContext, ReactNode, useState, useEffect } from 'react'
import { ethers } from 'ethers'

interface BlockchainContextType {
  provider: ethers.JsonRpcProvider | null
  chainId: number
  isConnected: boolean
  error: string | null
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(undefined)

export function BlockchainProvider({ children }: { children: ReactNode }) {
  const [provider, setProvider] = useState<ethers.JsonRpcProvider | null>(null)
  const [chainId, setChainId] = useState<number>(1) // Default to Ethereum Mainnet
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      // Initialize with Ethereum mainnet
      const mainnetProvider = new ethers.JsonRpcProvider('https://eth.public-rpc.com')
      setProvider(mainnetProvider)
      setChainId(1)
      setIsConnected(true)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize blockchain provider')
      setIsConnected(false)
    }
  }, [])

  return (
    <BlockchainContext.Provider value={{ provider, chainId, isConnected, error }}>
      {children}
    </BlockchainContext.Provider>
  )
}

export function useBlockchain(): BlockchainContextType {
  const context = useContext(BlockchainContext)
  if (!context) {
    throw new Error('useBlockchain must be used within BlockchainProvider')
  }
  return context
}
