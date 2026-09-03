import { ethers } from 'ethers'

// Token ABI (ERC-20 standard)
const ERC20_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
]

// Token addresses on Ethereum Mainnet
export const TOKEN_ADDRESSES = {
  ETH: '0x0000000000000000000000000000000000000000', // Native
  USDT: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
  USDC: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  DAI: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
}

export type ChainId = 1 | 5 | 11155111 // Mainnet, Goerli, Sepolia

// RPC URLs for different chains
const RPC_URLS: Record<ChainId, string> = {
  1: 'https://eth.public-rpc.com', // Mainnet
  5: 'https://goerli.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161', // Goerli
  11155111: 'https://rpc.ankr.com/eth_sepolia', // Sepolia
}

export interface TokenBalance {
  symbol: string
  name: string
  balance: string
  decimals: number
  address: string
}

export interface GasPrice {
  slow: string
  standard: string
  fast: string
}

export interface ExchangeRate {
  symbol: string
  usdPrice: string
}

/**
 * Get token balance for a specific address
 */
export async function getTokenBalance(
  address: string,
  tokenAddress: string,
  chainId: ChainId = 1
): Promise<TokenBalance> {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])

    // For native ETH
    if (tokenAddress === TOKEN_ADDRESSES.ETH || tokenAddress === '0x0000000000000000000000000000000000000000') {
      const balance = await provider.getBalance(address)
      return {
        symbol: 'ETH',
        name: 'Ethereum',
        balance: ethers.formatEther(balance),
        decimals: 18,
        address: '0x0000000000000000000000000000000000000000',
      }
    }

    // For ERC-20 tokens
    const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider)
    const [balance, decimals, symbol, name] = await Promise.all([
      contract.balanceOf(address),
      contract.decimals(),
      contract.symbol(),
      contract.name(),
    ])

    return {
      symbol,
      name,
      balance: ethers.formatUnits(balance, decimals),
      decimals,
      address: tokenAddress,
    }
  } catch (error) {
    console.error('[Blockchain] Error fetching token balance:', error)
    throw error
  }
}

/**
 * Get multiple token balances for an address
 */
export async function getMultipleTokenBalances(
  address: string,
  tokenAddresses: string[],
  chainId: ChainId = 1
): Promise<TokenBalance[]> {
  try {
    const balances = await Promise.all(
      tokenAddresses.map(tokenAddr => getTokenBalance(address, tokenAddr, chainId))
    )
    return balances
  } catch (error) {
    console.error('[Blockchain] Error fetching multiple token balances:', error)
    throw error
  }
}

/**
 * Get current gas prices
 */
export async function getGasPrices(chainId: ChainId = 1): Promise<GasPrice> {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])
    const feeData = await provider.getFeeData()

    const slow = ethers.formatUnits(feeData.gasPrice || 0, 'gwei')
    const standard = ethers.formatUnits((feeData.gasPrice || BigInt(0)) * BigInt(12) / BigInt(10), 'gwei')
    const fast = ethers.formatUnits((feeData.gasPrice || BigInt(0)) * BigInt(15) / BigInt(10), 'gwei')

    return { slow, standard, fast }
  } catch (error) {
    console.error('[Blockchain] Error fetching gas prices:', error)
    throw error
  }
}

/**
 * Get transaction details
 */
export async function getTransactionDetails(
  txHash: string,
  chainId: ChainId = 1
) {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])
    const tx = await provider.getTransaction(txHash)
    const receipt = await provider.getTransactionReceipt(txHash)

    if (!tx || !receipt) {
      throw new Error('Transaction not found')
    }

    return {
      hash: tx.hash,
      from: tx.from,
      to: tx.to,
      value: ethers.formatEther(tx.value),
      gasPrice: ethers.formatUnits(tx.gasPrice || 0, 'gwei'),
      gasLimit: tx.gasLimit.toString(),
      data: tx.data,
      status: receipt.status === 1 ? 'success' : 'failed',
      blockNumber: receipt.blockNumber,
      blockHash: receipt.blockHash,
      transactionIndex: receipt.index,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    console.error('[Blockchain] Error fetching transaction details:', error)
    throw error
  }
}

/**
 * Validate an Ethereum address
 */
export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address)
}

/**
 * Convert address to checksum format
 */
export function toChecksumAddress(address: string): string {
  try {
    return ethers.getAddress(address)
  } catch {
    return address
  }
}

/**
 * Get mock exchange rates for tokens (in production, use a price oracle)
 */
export async function getExchangeRates(): Promise<ExchangeRate[]> {
  try {
    // In production, integrate with Uniswap V3, Chainlink, or another price oracle
    // This is mock data for demonstration
    return [
      { symbol: 'ETH', usdPrice: '2543.21' },
      { symbol: 'USDT', usdPrice: '1.00' },
      { symbol: 'USDC', usdPrice: '1.00' },
      { symbol: 'DAI', usdPrice: '0.9999' },
    ]
  } catch (error) {
    console.error('[Blockchain] Error fetching exchange rates:', error)
    throw error
  }
}

/**
 * Get ENS name for an address (if available)
 */
export async function getENSName(address: string, chainId: ChainId = 1): Promise<string | null> {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])
    const name = await provider.lookupAddress(address)
    return name
  } catch (error) {
    console.error('[Blockchain] Error fetching ENS name:', error)
    return null
  }
}

/**
 * Get address from ENS name
 */
export async function getAddressFromENS(name: string, chainId: ChainId = 1): Promise<string | null> {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])
    const address = await provider.resolveName(name)
    return address
  } catch (error) {
    console.error('[Blockchain] Error resolving ENS name:', error)
    return null
  }
}

/**
 * Estimate transaction fee for a transfer
 */
export async function estimateTransferFee(
  fromAddress: string,
  toAddress: string,
  amount: string,
  tokenAddress: string,
  chainId: ChainId = 1
) {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URLS[chainId])

    if (tokenAddress === TOKEN_ADDRESSES.ETH || tokenAddress === '0x0000000000000000000000000000000000000000') {
      // Estimate native ETH transfer
      const { gasPrice } = await provider.getFeeData()
      const gasLimit = BigInt(21000) // Standard ETH transfer
      const fee = (gasPrice ?? BigInt(0)) * gasLimit

      return {
        gasLimit: gasLimit.toString(),
        gasPrice: ethers.formatUnits(gasPrice ?? BigInt(0), 'gwei'),
        estimatedFee: ethers.formatEther(fee),
      }
    } else {
      // Estimate ERC-20 transfer
      const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider)
      const gasEstimate = await provider.estimateGas({
        to: tokenAddress,
        data: contract.interface.encodeFunctionData('transfer', [toAddress, amount]),
        from: fromAddress,
      })

      const { gasPrice } = await provider.getFeeData()
      const fee = (gasPrice ?? BigInt(0)) * gasEstimate

      return {
        gasLimit: gasEstimate.toString(),
        gasPrice: ethers.formatUnits(gasPrice ?? BigInt(0), 'gwei'),
        estimatedFee: ethers.formatEther(fee),
      }
    }
  } catch (error) {
    console.error('[Blockchain] Error estimating transfer fee:', error)
    throw error
  }
}
