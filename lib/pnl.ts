export type StrategyType =
  | 'cc' | 'csp' | 'bps' | 'bcs' | 'ic'
  | 'strangle' | 'straddle' | 'butterfly' | 'bwb' | 'calendar'

export interface StrategyParams {
  stock: number
  strike?: number
  shortStrike?: number
  longStrike?: number
  shortCall?: number
  longCall?: number
  premium: number
  callPremium?: number
  width?: number
}

export function calcPnL(type: StrategyType, S: number, p: StrategyParams): number {
  const { stock = 540, strike = 540, shortStrike = 525, longStrike = 510,
          shortCall = 560, longCall = 575, premium, callPremium = 0 } = p

  switch (type) {
    case 'cc': {
      const K = strike, P = premium * 100
      return (S - stock) * 100 + (S > K ? -(S - K) * 100 + P : P)
    }
    case 'csp': {
      const K = strike, P = premium * 100
      return S < K ? (S - K) * 100 + P : P
    }
    case 'bps': {
      const K1 = shortStrike, K2 = longStrike, cr = premium * 100, w = (K1 - K2) * 100
      if (S >= K1) return cr
      if (S <= K2) return cr - w
      return cr - (K1 - S) * 100
    }
    case 'bcs': {
      const K1 = shortStrike, K2 = longStrike, cr = premium * 100, w = (K2 - K1) * 100
      if (S <= K1) return cr
      if (S >= K2) return cr - w
      return cr - (S - K1) * 100
    }
    case 'ic': {
      const K1 = shortStrike, K2 = longStrike, K3 = shortCall, K4 = longCall
      const pc = premium * 100, cc = callPremium * 100
      const pw = (K1 - K2) * 100, cw = (K4 - K3) * 100
      const pp = S >= K1 ? pc : S <= K2 ? pc - pw : pc - (K1 - S) * 100
      const cp = S <= K3 ? cc : S >= K4 ? cc - cw : cc - (S - K3) * 100
      return pp + cp
    }
    case 'strangle': {
      const K1 = longStrike, K2 = shortCall, cr = premium * 100
      if (S <= K1) return cr - (K1 - S) * 100
      if (S >= K2) return cr - (S - K2) * 100
      return cr
    }
    case 'straddle': {
      const K = strike, cost = premium * 100
      return Math.abs(S - K) * 100 - cost
    }
    case 'butterfly': {
      const K1 = longStrike, K2 = strike, K3 = longCall, cost = premium * 100
      if (S <= K1 || S >= K3) return -cost
      if (S <= K2) return (S - K1) * 100 - cost
      return (K3 - S) * 100 - cost
    }
    case 'bwb': {
      const K1 = longStrike, K2 = shortStrike, K3 = longCall, cr = premium * 100
      if (S <= K1) return cr
      if (S <= K2) return cr - (S - K1) * 100
      if (S <= K3) return cr - (K2 - K1) * 100 - (S - K2) * 100
      return cr - (K3 - K1) * 100
    }
    case 'calendar': {
      const K = strike, cr = premium * 100
      const dist = Math.abs(S - K)
      return cr - Math.max(0, dist - 3) * 40
    }
    default: return 0
  }
}

export function getBreakevens(type: StrategyType, p: StrategyParams): number[] {
  const { strike = 540, shortStrike = 525, longStrike = 510,
          shortCall = 560, premium, callPremium = 0 } = p
  switch (type) {
    case 'cc':    return [p.stock - premium]
    case 'csp':   return [strike - premium]
    case 'bps':   return [shortStrike - premium]
    case 'bcs':   return [shortStrike + premium]
    case 'ic':    return [shortStrike - (premium + callPremium), shortCall + (premium + callPremium)]
    case 'straddle': return [strike - premium, strike + premium]
    case 'strangle': return [longStrike - premium, shortCall + premium]
    default:      return []
  }
}
