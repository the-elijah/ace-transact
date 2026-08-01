'use client'

import useSWR from 'swr'
import {
  getTokenBalance,
  getMultipleTokenBalances,
  getGasPrices,
  getExchangeRates,
  getTransactionDetails,
  getENSName,
  TOKEN_ADDRESSES,
  type ChainId,
  type TokenBalance,
  type GasPrice,
  type ExchangeRate,
} from '@/lib/blockchain'

/**
 * Hook to fetch a single token balance
 */
export function useTokenBalance(
  address: string | null | undefined,
  tokenAddress: string,
  chainId: ChainId = 1
) {
  const { data, error, isLoading, mutate } = useSWR(
    address && tokenAddress ? [`token-balance-${address}-${tokenAddress}`, address, tokenAddress, chainId] : null,
    () => getTokenBalance(address!, tokenAddress, chainId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000, // 1 minute
      focusThrottleInterval: 300000, // 5 minutes
    }
  )

  return {
    balance: data as TokenBalance | undefined,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}

/**
 * Hook to fetch multiple token balances
 */
export function useMultipleTokenBalances(
  address: string | null | undefined,
  tokenAddresses: string[],
  chainId: ChainId = 1
) {
  const { data, error, isLoading, mutate } = useSWR(
    address && tokenAddresses.length > 0
      ? [`multi-token-balance-${address}`, address, JSON.stringify(tokenAddresses), chainId]
      : null,
    () => getMultipleTokenBalances(address!, tokenAddresses, chainId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      focusThrottleInterval: 300000,
    }
  )

  return {
    balances: data as TokenBalance[] | undefined,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}

/**
 * Hook to fetch default wallet tokens (ETH, USDT, USDC, DAI)
 */
export function useDefaultWalletBalances(
  address: string | null | undefined,
  chainId: ChainId = 1
) {
  const tokenAddresses = [
    TOKEN_ADDRESSES.ETH,
    TOKEN_ADDRESSES.USDT,
    TOKEN_ADDRESSES.USDC,
    TOKEN_ADDRESSES.DAI,
  ]

  return useMultipleTokenBalances(address, tokenAddresses, chainId)
}

/**
 * Hook to fetch current gas prices
 */
export function useGasPrices(chainId: ChainId = 1) {
  const { data, error, isLoading, mutate } = useSWR(
    [`gas-prices-${chainId}`, chainId],
    () => getGasPrices(chainId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000, // 30 seconds
      focusThrottleInterval: 60000, // 1 minute
    }
  )

  return {
    gasPrices: data as GasPrice | undefined,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}

/**
 * Hook to fetch token exchange rates
 */
export function useExchangeRates() {
  const { data, error, isLoading, mutate } = useSWR(
    'exchange-rates',
    getExchangeRates,
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // 5 minutes
      focusThrottleInterval: 600000, // 10 minutes
    }
  )

  return {
    rates: data as ExchangeRate[] | undefined,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}

/**
 * Hook to fetch transaction details
 */
export function useTransactionDetails(txHash: string | null | undefined, chainId: ChainId = 1) {
  const { data, error, isLoading, mutate } = useSWR(
    txHash ? [`tx-details-${txHash}`, txHash, chainId] : null,
    () => getTransactionDetails(txHash!, chainId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  )

  return {
    transaction: data,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}

/**
 * Hook to fetch ENS name for an address
 */
export function useENSName(address: string | null | undefined, chainId: ChainId = 1) {
  const { data, error, isLoading, mutate } = useSWR(
    address ? [`ens-name-${address}`, address, chainId] : null,
    () => getENSName(address!, chainId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 86400000, // 24 hours (ENS names change rarely)
    }
  )

  return {
    ensName: data as string | null | undefined,
    error: error as Error | undefined,
    isLoading,
    mutate,
  }
}
