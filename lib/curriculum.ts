import { ColorSet, COLORS } from './colors'
import { StrategyParams, StrategyType } from './pnl'

export interface QuizQuestion {
  q: string
  opts: string[]
  ans: number
  explain: string
}

export interface TheoryCard {
  label: string
  tag: ColorSet
  def: string
  practical: string
  formula: string
}

export interface LessonData {
  title: string
  pnlType?: StrategyType
  pnlParams?: StrategyParams
  lineColor?: string
  theory: TheoryCard[]
  quiz: QuizQuestion[]
}

export interface ModuleData {
  id: number
  title: string
  subtitle: string
  color: ColorSet
  icon: string
  desc: string
  lessons: LessonData[]
}

export const MODULES: ModuleData[] = [
  {
    id: 0, title: 'Foundation', subtitle: 'Greeks, IV rank & P&L diagrams',
    color: COLORS.gray, icon: 'M',
    desc: 'Lock in the language before building complexity. You already know CC and CSP — this module makes the mechanics explicit so every complex spread makes intuitive sense.',
    lessons: [
      {
        title: 'Options Greeks deep dive',
        theory: [
          { label: 'Delta', tag: COLORS.purple, def: 'Rate of change of option price per $1 move in the stock.', practical: 'Your CC has short delta — above the strike, gains offset dollar for dollar. Your CSP at 0.25 delta behaves like being long 25 SPY shares.', formula: 'Call delta: 0 to +1 | Put delta: −1 to 0' },
          { label: 'Gamma', tag: COLORS.coral, def: 'Rate of change of delta per $1 move. Highest ATM and near expiry.', practical: 'ATM + 7 DTE = peak gamma danger. Delta can flip from 0.50 to 0.90 on a $2 move. Always roll or close before this zone.', formula: 'Highest at ATM, spikes near expiry' },
          { label: 'Theta', tag: COLORS.teal, def: 'Daily premium decay. As seller, theta earns you money every day.', practical: 'At 30 DTE theta accelerates — this is why 30–45 DTE is the ideal entry window. Collect the steepest part of the curve then close at 50% profit.', formula: 'Seller earns theta daily | Decay accelerates 30→0 DTE' },
          { label: 'Vega', tag: COLORS.amber, def: 'Option price change per 1% change in implied volatility.', practical: 'As a premium seller you are short vega. IV spikes create paper losses even if SPY did not move. Hold through the spike — IV reverts. High IVR entry is your edge.', formula: 'Seller: short vega | IV spike = paper loss' },
        ],
        quiz: [
          { q: 'SPY drops $10. Your CSP has delta −0.30. What is the approximate P&L impact on your position?', opts: ['+$300 (put gained, you\'re short it — paper loss)', '−$300 loss on the position', '+$30 gain', 'No impact'], ans: 0, explain: 'You are short the put. When SPY falls, the put gains value. You sold it, so it\'s a paper loss: delta 0.30 × $10 × 100 = ~$300.' },
          { q: 'Your covered call is 4 DTE and SPY is exactly at your $555 strike. What is the main risk?', opts: ['Theta — decay accelerates', 'Gamma risk — delta can flip rapidly, assignment likely', 'Vega risk — IV will spike', 'No risk — just wait for expiry'], ans: 1, explain: 'ATM at 4 DTE is peak gamma. Delta can move from 0.50 to 1.0 on a $2 move. Close or roll — do not wait for Friday.' },
          { q: 'VIX spikes from 16 to 28 overnight. Your CSP shows a $400 paper loss but SPY only fell $3. Why?', opts: ['Delta — the $3 move caused it', 'Vega — the IV spike inflated the option you sold', 'Theta — time value erosion', 'Gamma — near expiry instability'], ans: 1, explain: 'Short vega in action. The IV spike made your short put more expensive — a paper loss even though SPY barely moved. If your thesis is intact, hold. IV reverts.' },
        ]
      },
      {
        title: 'IV rank & IV percentile',
        theory: [
          { label: 'IV rank (IVR)', tag: COLORS.purple, def: 'Where current IV sits in its 52-week high/low range.', practical: 'Formula: (current IV − 52wk low) / (52wk high − 52wk low). IVR 70% = IV is in the top 30% of its annual range. Sell premium here.', formula: 'IVR = (curr − low) / (high − low)' },
          { label: 'IV percentile (IVP)', tag: COLORS.teal, def: 'Percentage of days in the past 252 where IV was lower than today.', practical: 'IVP 70% = IV was lower on 70% of days. More robust than IVR because it counts all days, not just the endpoints. Use when a crash spike distorts the 52wk high.', formula: 'IVP = days with lower IV / 252' },
          { label: 'When to sell premium', tag: COLORS.amber, def: 'IVR > 35% and IVP > 50% — both should confirm.', practical: 'In low-IVR environments (IVR < 20%) you collect minimal premium for full directional risk. Wait for elevated IV. The patience trade has higher expectancy.', formula: 'Sell: IVR > 35% | Avoid: IVR < 20%' },
          { label: 'IVR vs IVP divergence', tag: COLORS.coral, def: 'When one spike distorts the 52wk high, IVR looks low but IVP is elevated.', practical: 'IVR 20% but IVP 65%? Trust IVP. A single crash day inflated the 52wk high, making IVR falsely low. IV is actually above median — acceptable to sell.', formula: 'Post-crash: trust IVP over IVR' },
        ],
        quiz: [
          { q: 'SPY IV range over 52 weeks: 12%–45%. Current IV = 14%. What is IVR?', opts: ['6%', '31%', '14%', '45%'], ans: 0, explain: 'IVR = (14−12)/(45−12) = 2/33 = ~6%. Extremely low — premiums are historically thin. Do not sell options here.' },
          { q: 'IVR is 8% but IVP is 62%. What does this likely indicate?', opts: ['A crash spike distorted the 52-week high — IVP is more reliable here', 'Both metrics are broken', 'IV is low — avoid selling', 'IVR is always more accurate'], ans: 0, explain: 'A single extreme spike inflates the 52wk high, making IVR artificially low. IVP counts all 252 days — it\'s more robust. At IVP 62%, IV is above median: acceptable to sell carefully.' },
          { q: 'When is the ideal time to enter a CSP or CC from an IV perspective?', opts: ['VIX at 12, IVR at 9% — quiet markets are safest', 'IVR above 35%, IVP above 50% — elevated premium', 'Right before earnings — maximum premium', 'After a big drop — oversold bounce'], ans: 1, explain: 'Sell when IV is historically elevated. Low IV = thin premium for full directional risk. Pre-earnings IV is high but IV crush risk is severe. Always check both IVR and IVP before entry.' },
        ]
      },
      {
        title: 'P&L diagram fluency',
        pnlType: 'bps',
        pnlParams: { stock: 540, shortStrike: 525, longStrike: 510, premium: 3.2 },
        lineColor: COLORS.teal.border,
        theory: [
          { label: 'Reading the diagram', tag: COLORS.teal, def: 'Every option strategy has a unique P&L shape. Learning to sketch these from memory is the foundation of complex trading.', practical: 'Flat top = max profit zone. Flat bottom = max loss zone. Diagonal line = the transition zone. Kinks = strike prices.', formula: 'Kinks = strikes | Flat = max profit or loss' },
          { label: 'Covered call shape', tag: COLORS.purple, def: 'Rising line below breakeven, flat above the strike. The cap is visible as the flat top.', practical: 'Hover the P&L chart above. Below your breakeven = losses grow dollar-for-dollar. Between breakeven and strike = profit zone. Above strike = flat (capped).', formula: 'BE = stock price − premium | Max profit = strike − stock + premium' },
          { label: 'CSP shape', tag: COLORS.coral, def: 'Flat top at max profit, then falling below the short strike. Identical shape to CC — they are synthetically equivalent.', practical: 'Above strike = keep full premium. Below breakeven = losses grow. This synthetic equivalence is why CSP and CC are called "the wheel" — they share the same risk profile.', formula: 'BE = strike − premium | Max profit = premium' },
          { label: 'Vertical spread shape', tag: COLORS.amber, def: 'Two kinks (two strikes), flat top AND flat bottom. Max loss is now defined.', practical: 'The flat bottom is what\'s new vs a naked CSP. Your long put caps losses at the long strike. This shape is the building block for iron condors, butterflies, and all complex structures.', formula: 'Max loss = (width − credit) × 100' },
        ],
        quiz: [
          { q: 'You sold a SPY $525 CSP for $4.10. Where is your breakeven at expiry?', opts: ['$525.00', '$520.90', '$529.10', '$510.00'], ans: 1, explain: 'CSP breakeven = strike − premium = $525 − $4.10 = $520.90. Above $525 you keep the full $410. Below $520.90 you lose dollar for dollar.' },
          { q: 'A P&L diagram has 4 kinks and two flat regions. What structure is this?', opts: ['Vertical spread', 'Straddle', 'Iron condor or iron butterfly', 'Ratio spread'], ans: 2, explain: '4 kinks = 4 distinct strikes. Two flat regions (max profit in the middle, max loss on ends) = iron condor or iron butterfly. The condor has a wide profit tent; the butterfly a narrow peak.' },
          { q: 'On a covered call diagram, what does the flat region above the strike represent?', opts: ['Unlimited upside still available', 'Maximum profit — gains are capped at the strike', 'A danger zone requiring adjustment', 'Where assignment will not occur'], ans: 1, explain: 'The flat top is your max profit zone. Above your strike, every dollar SPY gains is offset by the short call. You traded unlimited upside for the premium collected.' },
        ]
      },
    ]
  },
  {
    id: 1, title: 'Vertical spreads', subtitle: 'Defined-risk directional trades',
    color: COLORS.teal, icon: '1',
    desc: 'Your CSP becomes a bull put spread by adding one long put below it. Defined max loss, lower margin, capital-efficient. The foundation for every complex structure ahead.',
    lessons: [
      {
        title: 'Bull put spread',
        pnlType: 'bps',
        pnlParams: { stock: 540, shortStrike: 525, longStrike: 510, premium: 3.2 },
        lineColor: COLORS.teal.border,
        theory: [
          { label: 'Structure', tag: COLORS.teal, def: 'Sell a higher-strike put + buy a lower-strike put. Same expiry. Net credit.', practical: 'Your $525 short put is protected by the $510 long put. Max loss is capped — unlike a naked CSP, you cannot lose more than the spread width minus credit.', formula: 'Credit = short put premium − long put premium' },
          { label: 'Max profit', tag: COLORS.teal, def: 'Net credit × 100. SPY stays above short strike at expiry.', practical: 'Both puts expire worthless. You keep the $320 credit. Same outcome as a profitable CSP — but with far less capital at risk.', formula: 'Max profit = credit × 100' },
          { label: 'Max loss', tag: COLORS.coral, def: '(Width − credit) × 100. SPY falls below the long strike.', practical: '$525 − $510 = $15 wide. Max loss = ($15 − $3.20) × 100 = $1,180. No matter how far SPY falls, loss stops at $1,180.', formula: 'Max loss = (width − credit) × 100' },
          { label: 'Breakeven', tag: COLORS.amber, def: 'Short strike minus net credit.', practical: '$525 − $3.20 = $521.80. Below this price you start losing money at expiry.', formula: 'BE = short strike − credit' },
        ],
        quiz: [
          { q: 'Bull put spread: sell $530 put, buy $515 put, collect $3.50 credit. What is the max loss?', opts: ['$350', '$1,150', '$1,500', '$650'], ans: 1, explain: 'Width = $530 − $515 = $15. Max loss = ($15 − $3.50) × 100 = $1,150. The long $515 put is your insurance — losses stop completely below that strike.' },
          { q: 'Why does a bull put spread require far less margin than a naked CSP?', opts: ['It collects less premium', 'The long put defines and caps max loss, reducing broker margin requirement', 'It has higher probability of profit', 'The strikes are different'], ans: 1, explain: 'Broker margin = max possible loss. Naked CSP max loss can be $50,000+. Spread max loss is capped at width minus credit. This dramatically reduces buying power used.' },
          { q: 'Your bull put spread hits 50% profit at 22 DTE. What should you do?', opts: ['Hold to expiry for the remaining premium', 'Close and redeploy into a new 30–45 DTE spread', 'Add more contracts since it\'s working', 'Roll to a closer strike'], ans: 1, explain: '50% profit at 21+ DTE is the optimal exit. You\'ve captured the steepest theta decay. Holding risks gamma acceleration for half the remaining reward. Close and start the clock again.' },
        ]
      },
      {
        title: 'Bear call spread',
        pnlType: 'bcs',
        pnlParams: { stock: 540, shortStrike: 555, longStrike: 570, premium: 2.8 },
        lineColor: COLORS.coral.border,
        theory: [
          { label: 'Structure', tag: COLORS.coral, def: 'Sell a lower-strike call + buy a higher-strike call. Same expiry. Net credit.', practical: 'Mirror of the bull put spread. You collect a credit and profit if SPY stays below your short call. Bearish or neutral thesis.', formula: 'Credit = short call premium − long call premium' },
          { label: 'Max profit', tag: COLORS.teal, def: 'Net credit if SPY closes below the short call.', practical: 'SPY at $542 at expiry — $555 and $570 calls both expire worthless. You keep the $280 credit.', formula: 'Max profit = credit × 100' },
          { label: 'Max loss', tag: COLORS.coral, def: '(Width − credit) × 100 if SPY closes above both strikes.', practical: 'SPY rallies to $580. Net option loss = $1,500 − $280 = $1,220. The long $570 call caps your loss above that level.', formula: 'Max loss = (width − credit) × 100' },
          { label: 'Breakeven', tag: COLORS.amber, def: 'Short strike plus net credit.', practical: '$555 + $2.80 = $557.80. SPY can rally $17.80 from current levels before you start losing.', formula: 'BE = short call strike + credit' },
        ],
        quiz: [
          { q: 'Bear call spread: sell $555 call, buy $570 call, collect $2.80. SPY expires at $560. What is P&L?', opts: ['+$280', '−$220', '+$80', '−$500'], ans: 1, explain: 'SPY at $560 is $5 above short strike. Short call loss = $500. Credit = $280. Net = −$220. The long $570 call isn\'t reached yet, so it has no intrinsic value.' },
          { q: 'When would you choose a bear call spread over a covered call on SPY?', opts: ['When you want more premium', 'When you don\'t own SPY shares and want a defined-risk bearish/neutral trade', 'When IV is low', 'When you expect a large rally'], ans: 1, explain: 'The bear call spread requires no shares. Max risk = spread width minus credit — ideal for accounts where undefined risk isn\'t permitted.' },
        ]
      },
      {
        title: 'Spread width & credit selection',
        theory: [
          { label: '$5 wide spreads', tag: COLORS.teal, def: 'Low credit (~$0.80–$1.50), low margin, higher return on capital.', practical: 'Great for smaller accounts. Requires more contracts for same dollar profit. Good for high-frequency premium collection strategy.', formula: 'Max loss ≈ $350–$420 per spread' },
          { label: '$10 wide spreads', tag: COLORS.purple, def: 'Standard. Credit ~$1.50–$3.50. Good balance of risk/reward.', practical: 'Most common for SPY/QQQ. Credit of $2–$3 on a $10 spread = 20–30% of width. Good risk/reward and manageable margin.', formula: 'Max loss ≈ $650–$850 per spread' },
          { label: '$20–$25 wide spreads', tag: COLORS.coral, def: 'Higher credit ($4–$7+), higher absolute risk.', practical: 'Used by larger accounts targeting more premium per trade. Fewer contracts but larger individual exposure per spread.', formula: 'Max loss ≈ $1,300–$2,100 per spread' },
          { label: 'Credit rule of thumb', tag: COLORS.amber, def: 'Collect at least 25–33% of the spread width.', practical: 'On a $10 wide spread: need at least $2.50 credit. If credit < 25% of width, the risk/reward is poor. Skip the trade and wait for better IV.', formula: 'Credit ≥ 0.25 × width (minimum acceptable)' },
        ],
        quiz: [
          { q: 'A $10 wide bull put spread offers only $1.80 credit. Should you trade it?', opts: ['Yes — any credit is good on defined-risk trades', 'No — $1.80 is only 18% of width, below the 25% minimum', 'Yes — it\'s a defined risk trade', 'Only if IVR is above 50%'], ans: 1, explain: '$1.80 on a $10 wide spread = 18% of width. You need at least $2.50 (25%). At $1.80, max loss of $8.20 vs $1.80 gain is a poor ratio. Pass and wait.' },
        ]
      },
      {
        title: 'Live trade walkthrough',
        theory: [
          { label: 'Step 1: Check IVR & IVP', tag: COLORS.gray, def: 'IVR > 35%, IVP > 50% — both must confirm before you trade.', practical: 'thinkorswim: Stock Hacker → IV Rank column. Tasty: watchlist → IVR column. If conditions not met, add to watchlist and check tomorrow.', formula: 'IVR > 35% AND IVP > 50% = entry condition' },
          { label: 'Step 2: Strike selection', tag: COLORS.teal, def: 'Find the 20–30 delta put for your short strike. Go $10–$15 lower for the long.', practical: 'thinkorswim option chain: delta column. Target 0.20–0.30 delta = ~70–80% probability of profit. Verify the credit is ≥25% of spread width.', formula: 'Short: 0.20–0.30 delta | Long: 0.05–0.10 delta' },
          { label: 'Step 3: Order entry', tag: COLORS.purple, def: 'Enter as a single spread order — not two separate legs.', practical: 'Right-click spread → Sell vertical. Start at the mid price. Adjust by $0.05 toward the natural if not filled in 2 minutes. Never use market orders on spreads.', formula: 'Limit order at mid price | Adjust $0.05 at a time' },
          { label: 'Step 4: Journal & alerts', tag: COLORS.amber, def: 'Log every trade immediately. Set alerts at 50% profit and 21 DTE.', practical: 'Record: ticker, strikes, expiry, credit, max loss, breakeven, 50% target, management date. Without a journal you cannot learn from mistakes.', formula: 'Journal every trade — wins and losses equally' },
        ],
        quiz: [
          { q: 'You place a spread limit order at mid and it doesn\'t fill after 2 minutes. What do you do?', opts: ['Market order — just get filled', 'Adjust limit by $0.05 toward the natural price', 'Cancel and don\'t trade today', 'Wait 30 more minutes'], ans: 1, explain: 'Adjust by $0.05 toward the natural (give the market maker a slightly better deal). Never use market orders on multi-leg spreads — the bid-ask on each leg creates terrible fills.' },
        ]
      },
    ]
  },
  {
    id: 2, title: 'Iron condors', subtitle: 'Range-bound premium selling',
    color: COLORS.purple, icon: '2',
    desc: 'Two vertical spreads stitched together — sell both wings, profit if SPY stays in the middle. The workhorse strategy of professional premium sellers.',
    lessons: [
      {
        title: 'Anatomy of an iron condor',
        pnlType: 'ic',
        pnlParams: { stock: 540, shortStrike: 520, longStrike: 505, premium: 2.8, shortCall: 560, longCall: 575, callPremium: 2.4 },
        lineColor: COLORS.purple.border,
        theory: [
          { label: 'Structure', tag: COLORS.purple, def: 'Bull put spread (below) + Bear call spread (above). Same expiry. One order, four legs.', practical: 'Sell $520/$505 put spread AND $560/$575 call spread simultaneously. Both spreads contribute credit. Both must expire worthless for max profit.', formula: 'Total credit = put credit + call credit' },
          { label: 'Profit zone', tag: COLORS.teal, def: 'SPY stays between the two short strikes at expiry.', practical: '$520 to $560 is your tent. Both spreads expire worthless, you keep both credits. The wider the profit tent, the lower the credit — there\'s always a trade-off.', formula: 'Profit zone = short put to short call' },
          { label: 'Max loss', tag: COLORS.coral, def: 'If one wing is breached: (wing width − total credit) × 100. Not both wings simultaneously.', practical: 'If SPY crashes below $505, put spread loses $15 − $2.80 = $12.20 × 100. The call credit ($240) offsets part. Max loss = $1,220 − $240 = $980.', formula: 'Max loss on one wing minus total credit' },
          { label: 'Breakevens', tag: COLORS.amber, def: 'Lower BE = short put − total credit | Upper BE = short call + total credit.', practical: 'Total credit = $5.20. Lower BE = $520 − $5.20 = $514.80. Upper BE = $560 + $5.20 = $565.20. SPY has a wide range to stay profitable.', formula: 'BEs = short strikes ± total credit' },
        ],
        quiz: [
          { q: 'Iron condor: sell $520/$505 put + sell $560/$575 call. Collect $5.20 total. What is the full profit zone?', opts: ['$505 to $575', '$520 to $560', '$514.80 to $565.20', 'Between $505 and $560'], ans: 1, explain: 'The full credit zone (max profit) is between the two short strikes: $520 to $560. Below $514.80 or above $565.20 you start losing money.' },
          { q: 'SPY is at $555 — testing your $560 short call with 14 DTE. What is the priority action?', opts: ['Do nothing — it hasn\'t breached yet', 'Close the entire condor immediately', 'Roll the call side up and out for a credit, or close the tested wing', 'Add another condor to average in'], ans: 2, explain: 'When a wing is tested at 14 DTE: roll short call up and out to later expiry for a credit, or close the call spread and let the put spread run. Never add contracts — don\'t average into a loser.' },
          { q: 'Why is the iron condor particularly suited to SPY or SPX?', opts: ['Lowest commissions', 'High liquidity, tight bid-ask spreads, no single-stock event risk', 'They always trade in a range', 'IV is always elevated on indexes'], ans: 1, explain: 'SPY/SPX offer the tightest bid-ask spreads on multi-leg orders, highest option volume, and index diversification — no single earnings report can gap them 20% overnight.' },
        ]
      },
      {
        title: 'Strike selection & probability',
        theory: [
          { label: '16 delta rule', tag: COLORS.purple, def: 'Target 16-delta short strikes — ~84% probability of profit (1 standard deviation OTM).', practical: 'On SPY with IVR > 40%: 16-delta put is ~$15–$20 OTM. 16-delta call is ~$15–$20 OTM. Your total tent is $30–$40 wide.', formula: '16 delta ≈ 84% POP | 30 delta ≈ 70% POP' },
          { label: 'Credit vs probability', tag: COLORS.amber, def: 'Higher delta = more credit but lower probability. Lower delta = less credit, higher probability.', practical: 'Beginners: use 16 delta. As you gain experience, 20–25 delta for more credit — but adjustments become more frequent.', formula: 'Sweet spot: 15–25 delta on both wings' },
          { label: 'Width selection', tag: COLORS.teal, def: '$10–$15 wing width is standard for SPY. Wider = more max loss but lower chance of total loss.', practical: 'On a $15 wide condor collecting $5.20 total: max loss = $9.80 per side. Credit should be ≥30% of wing width.', formula: 'Credit / wing width ≥ 30%' },
        ],
        quiz: [
          { q: 'You want ~84% probability of profit on your iron condor. Which delta targets your short strikes?', opts: ['30 delta', '50 delta (ATM)', '16 delta', '5 delta'], ans: 2, explain: '16-delta = ~1 standard deviation OTM — the market prices this as ~16% chance of expiring ITM = ~84% probability of profit. Classic premium seller\'s target.' },
        ]
      },
      {
        title: 'Adjustment tactics',
        theory: [
          { label: '21 DTE rule', tag: COLORS.teal, def: 'Close the condor at 21 DTE if not already at 50% profit.', practical: 'Gamma risk accelerates inside 21 DTE. A $5 SPY move at 10 DTE can flip a profitable condor to max loss. Exit early and redeploy.', formula: 'Close: 50% profit OR 21 DTE, whichever first' },
          { label: 'Rolling the tested side', tag: COLORS.purple, def: 'Roll tested wing up/out for a credit — never a debit.', practical: 'Short call at $555, SPY at $552. Roll: buy back $555 call, sell $565 call one month out. Collect $0.80 credit. Extended tent and more premium.', formula: 'Roll = buy back + sell further OTM/later expiry' },
          { label: 'Take the loss', tag: COLORS.coral, def: 'At 200% of credit received, close the position.', practical: 'Collected $5.20. If position costs $10.40 to close, take the $520 loss. Don\'t let losers become max losers. Cut and redeploy.', formula: 'Stop loss: 200% of credit received' },
        ],
        quiz: [
          { q: 'Your condor collected $5.20. When should you close or adjust?', opts: ['Only at expiry', 'At 50% profit ($2.60 value) or 21 DTE, whichever first', 'When either wing is breached', 'After 30 days regardless'], ans: 1, explain: 'The 50% profit / 21 DTE rule is the condor manager\'s playbook. At 50% you\'ve captured peak theta. At 21 DTE gamma makes the final leg dangerous vs remaining reward.' },
        ]
      },
      {
        title: 'Live trade: index condor',
        theory: [
          { label: 'Ticker choice', tag: COLORS.gray, def: 'SPY, SPX, RUT (IWM), or QQQ. SPX has favourable tax treatment in the US.', practical: 'For Canadians in RRSP/TFSA: SPY is simplest. SPX is cash-settled (no early assignment risk on short legs). SPX options settle at Friday open — no pin risk weekend.', formula: 'SPX = cash-settled | SPY = shares on assignment' },
          { label: 'Entry checklist', tag: COLORS.teal, def: 'All 5 conditions before entry: IVR > 35% | 30–45 DTE | 16-delta shorts | Credit ≥ 30% of width | Defined risk both sides.', practical: 'Log: ticker, put strikes, call strikes, expiry, total credit, max loss, both breakevens, 50% profit target, 21 DTE management date.', formula: 'All 5 conditions = green light to trade' },
          { label: 'Order mechanics', tag: COLORS.purple, def: 'Enter all 4 legs as one order. Most platforms support native condor entry.', practical: 'thinkorswim: right-click → Sell → Iron Condor. Tasty: click short strikes → Sell Condor. One order, one commission. Fill at mid, adjust $0.05 if needed.', formula: 'One order, four legs, tightest fills' },
        ],
        quiz: [
          { q: 'What is the advantage of SPX over SPY options for an iron condor?', opts: ['Lower premium', 'Cash-settled — no assignment risk, and 60/40 tax treatment in US', 'Smaller contract size', 'More liquidity'], ans: 1, explain: 'SPX options are European-style (cash-settled, no early assignment) and qualify for 60/40 tax treatment in the US. For Canadians, SPY is simpler. US traders often prefer SPX for the tax benefits.' },
        ]
      },
    ]
  },
  {
    id: 3, title: 'Straddles & strangles', subtitle: 'Volatility plays',
    color: COLORS.coral, icon: '3',
    desc: 'Sell both sides for income (undefined risk, high credit) or buy both sides to profit from a big move either way. Understanding IV crush is the key to both.',
    lessons: [
      {
        title: 'Short strangle mechanics',
        pnlType: 'strangle',
        pnlParams: { stock: 540, longStrike: 520, shortCall: 560, premium: 5.8 },
        lineColor: COLORS.coral.border,
        theory: [
          { label: 'Structure', tag: COLORS.coral, def: 'Sell OTM put + sell OTM call. No long protection. Undefined risk.', practical: 'Collect full premium from both sides. Profit if SPY stays between strikes. No cap on loss if SPY moves violently — this is the trade-off vs a condor.', formula: 'Higher credit than condor | Undefined risk' },
          { label: 'When to use', tag: COLORS.amber, def: 'IVR > 50%. Underlying you understand well. High-conviction range-bound thesis.', practical: 'Best on liquid indexes or high-IV single stocks. Size at 1/3 of equivalent condor size — undefined risk demands much smaller position.', formula: 'Use sparingly | Size at 1/3 condor size' },
          { label: 'Management', tag: COLORS.teal, def: '50% profit target. Close at 200% loss. Never let undefined-risk trades go to expiry untouched.', practical: 'If SPY breaks a strike, close the tested side immediately. Roll the untested side toward current price for credit to offset the loss.', formula: '50% profit | 200% loss stop | Active required' },
        ],
        quiz: [
          { q: 'Short strangle vs iron condor: same strikes. Key difference?', opts: ['Strangle has higher probability of profit', 'Strangle collects more credit but has undefined risk; condor adds long protection, caps risk', 'They are identical in risk', 'Condor is more profitable in volatile markets'], ans: 1, explain: 'Strangle has no long options protecting short strikes — losses are theoretically unlimited. Condor adds a long put and call as insurance — lower credit but defined max loss.' },
          { q: 'SPY gaps down to $510, below your $520 short put in a strangle. Priority?', opts: ['Do nothing — it will recover', 'Close the tested $520 put immediately; assess the call side separately', 'Add more strangles to average', 'Roll both sides'], ans: 1, explain: 'With undefined risk, a tested short put now ITM needs immediate attention. Close it to stop the bleeding, then evaluate the call separately. The call at $560 is now 50 points OTM — may be worth holding or rolling closer.' },
        ]
      },
      {
        title: 'Long straddle for events',
        pnlType: 'straddle',
        pnlParams: { stock: 540, strike: 540, premium: 8.5 },
        lineColor: COLORS.blue.border,
        theory: [
          { label: 'Structure', tag: COLORS.blue, def: 'Buy ATM call + buy ATM put. Same strike, same expiry. Net debit.', practical: 'Profit if SPY moves significantly in EITHER direction. You need a big move — not direction. Best before catalysts (earnings, Fed, CPI).', formula: 'Cost = ATM call + ATM put premium' },
          { label: 'IV crush risk', tag: COLORS.coral, def: 'IV spikes before events, then collapses after announcement — even if the stock moves a lot.', practical: 'Stock moves $10 but IV drops 30% — your straddle may still lose value. The move must exceed the IV crush. Buy straddles BEFORE the IV spike, not the day of.', formula: 'Profit requires: stock move > IV crush loss' },
          { label: 'Breakevens', tag: COLORS.teal, def: 'Upper BE = strike + total cost | Lower BE = strike − total cost.', practical: 'Straddle costs $8.50. SPY needs to move above $548.50 or below $531.50 just to break even. This is why big moves can still lose money.', formula: 'BE = strike ± total premium paid' },
        ],
        quiz: [
          { q: 'You buy an ATM SPY straddle for $8.50 before Fed. SPY moves $12 after the announcement. Is this automatically profitable?', opts: ['Yes — $12 > $8.50 cost', 'Depends — if IV drops significantly, net P&L may still be negative', 'No — straddles only profit from downside', 'Yes, if held to expiry'], ans: 1, explain: 'The $12 move must net out against IV crush. If IV was 35% pre-Fed and drops to 18% after, the IV crush alone could cost $6–$8. Your $12 intrinsic gain minus IV crush determines actual P&L.' },
        ]
      },
      {
        title: 'IV crush risk',
        theory: [
          { label: 'What is IV crush', tag: COLORS.coral, def: 'After a known event, IV collapses because uncertainty resolves.', practical: 'A stock at 80% IV pre-earnings might drop to 35% post-announcement — regardless of the stock\'s move. Option buyers lose from this collapse.', formula: 'IV crush = post-event IV − pre-event IV' },
          { label: 'Sellers love it', tag: COLORS.teal, def: 'Sell elevated premium BEFORE the event. After IV crush, buy it back cheap.', practical: 'Sell a strangle when IVR > 60% pre-earnings. After announcement, IV collapses. Close for 50–70% profit in one day — before the position can move against you.', formula: 'Entry: 1 day before | Exit: day after open' },
          { label: 'Expected move', tag: COLORS.amber, def: 'The straddle price = market\'s expected move. This is priced in via elevated IV.', practical: 'If the SPY straddle costs $8, the market expects a ±$8 move. Buying the straddle means betting SPY moves MORE than $8. This is a low-probability bet statistically.', formula: 'Expected move ≈ ATM straddle price' },
        ],
        quiz: [
          { q: 'CPI data releases tomorrow. IVR jumps to 72%. You sell a 2-day strangle. What is the rationale?', opts: ['Collect elevated premium; IV will crush after data release, making strangle cheap to close', 'High IV means high risk — avoid', 'Long straddle is better here', 'Wait for IV to fall first'], ans: 0, explain: 'Selling pre-event when IVR is very high (72%) is a classic IV crush play. Sell the elevated premium, data releases, IV collapses — buy back the strangle for a fraction. This is how professional sellers exploit known events.' },
        ]
      },
      {
        title: 'Strangle management rules',
        theory: [
          { label: '50% profit rule', tag: COLORS.teal, def: 'Close at 50% of credit received — always.', practical: 'Collected $8.00 on a strangle. When you can close for $4.00, close it. Don\'t overstay. The remaining $4 isn\'t worth the undefined-risk exposure.', formula: 'Target: close at 50% of credit received' },
          { label: 'Rolling inverted strangles', tag: COLORS.coral, def: 'When stock moves past a short strike, roll the untested side toward current price.', practical: 'SPY at $570. Short call at $560 (ITM), short put at $520 (far OTM). Roll put up to $540 for additional credit — bringing the tent closer to current price.', formula: 'Roll untested side toward current price for credit' },
          { label: 'Position sizing', tag: COLORS.amber, def: 'Strangle size = 1/3 to 1/2 of equivalent condor size.', practical: 'If you\'d trade 3 condors, trade 1 strangle. Undefined risk demands much smaller absolute position size. The higher credit doesn\'t justify larger size.', formula: 'Undefined risk = much smaller size' },
        ],
        quiz: [
          { q: 'You sold a strangle for $8.00. The position is now worth $16.00 to close. What should you do?', opts: ['Hold — it will revert', 'Close for the $800 loss (200% stop) and move on', 'Double down to average in', 'Roll both sides further OTM'], ans: 1, explain: 'The 200% loss stop is non-negotiable on undefined-risk trades. At 2× credit, the position has moved significantly against you. A defined loss now is far better than letting an undefined-risk trade continue.' },
        ]
      },
    ]
  },
  {
    id: 4, title: 'Calendars & diagonals', subtitle: 'Time spreads',
    color: COLORS.amber, icon: '4',
    desc: 'Trade the difference in time decay between two expirations. The diagonal (poor man\'s covered call) is a capital-efficient alternative to buying 100 shares.',
    lessons: [
      {
        title: 'Calendar spread mechanics',
        pnlType: 'calendar',
        pnlParams: { stock: 540, strike: 540, premium: 3.8 },
        lineColor: COLORS.amber.border,
        theory: [
          { label: 'Structure', tag: COLORS.amber, def: 'Sell near-term option + buy same-strike far-term option. Net debit.', practical: 'Sell SPY $540 call expiring in 30 days. Buy SPY $540 call expiring in 60 days. Profit if SPY stays near $540 as the near term decays faster.', formula: 'Net debit = far premium − near premium' },
          { label: 'Time decay edge', tag: COLORS.teal, def: 'Near-term theta > far-term theta — profit from the differential.', practical: 'Near call: −$8/day theta. Far call: −$5/day. Net: +$3/day in your favour. As long as SPY stays near the strike, this edge compounds daily.', formula: 'Edge = near theta rate − far theta rate' },
          { label: 'Vega profile', tag: COLORS.purple, def: 'Calendars are long vega — they profit from IV expansion. Enter in low IVR environments.', practical: 'Best entered when IVR < 30%. If IV rises after entry, the far-term option gains more value than near-term. This is why you use calendars in low IV and condors in high IV.', formula: 'Low IVR → calendar | High IVR → condor' },
        ],
        quiz: [
          { q: 'You enter a calendar in low-IV environment (IVR = 15%). Why is this the right environment?', opts: ['Low IV means lower cost to enter', 'Low IV calendars benefit from IV expansion — far option gains more than near if IV rises', 'IV doesn\'t affect calendars', 'Theta is faster in low IV'], ans: 1, explain: 'Calendars are long vega. Entering in low IVR means you buy the far option cheaply. If IV normalises, your long far-term option gains significant value. It\'s a mean-reversion IV trade.' },
        ]
      },
      {
        title: 'Poor man\'s covered call',
        theory: [
          { label: 'Structure', tag: COLORS.amber, def: 'Buy deep ITM LEAPS call (1–2 years out) + sell short-dated OTM call against it.', practical: 'Instead of $54,000 for 100 SPY shares, buy a deep ITM LEAPS for ~$8,000–$12,000. Then sell monthly calls against it exactly like a covered call. Capital requirement drops 80%.', formula: 'LEAPS delta > 0.80 for best synthetic equivalence' },
          { label: 'LEAPS selection', tag: COLORS.purple, def: 'Buy LEAPS with delta 0.80+ and at least 12 months to expiry.', practical: 'SPY $480 LEAPS call (2 years out) with delta ~0.90. Behaves almost like owning shares. As you sell monthly calls, you gradually reduce your cost basis in the LEAPS.', formula: 'Select: delta > 0.80, DTE > 365' },
          { label: 'Key risk', tag: COLORS.coral, def: 'LEAPS can go to zero if stock drops significantly — unlike shares which retain value.', practical: 'SPY fell 35% in 2022. A deep ITM LEAPS call would lose significant value. Unlike actual shares, the LEAPS can expire worthless. Manage by choosing strikes conservatively.', formula: 'LEAPS risk = total premium paid if stock crashes' },
          { label: 'Cost basis reduction', tag: COLORS.teal, def: 'Each month of selling calls reduces your LEAPS cost basis.', practical: 'LEAPS cost $9,000. After 12 months of selling $250–$400/month in calls, basis reduced to $6,000–$7,800. Eventually the LEAPS is essentially free.', formula: 'Monthly credit × 12 ≈ annual cost basis reduction' },
        ],
        quiz: [
          { q: 'Why use a PMCC instead of buying 100 SPY shares?', opts: ['Higher probability of profit', 'Capital efficiency — same delta exposure for 80% less capital', 'No risk of loss', 'Better theta decay'], ans: 1, explain: 'The PMCC uses a deep ITM LEAPS (delta ~0.85) to simulate 100 shares at a fraction of the cost. Capital saved can be deployed elsewhere. Same CC income generation, dramatically less capital committed.' },
        ]
      },
      {
        title: 'Vega exposure & term structure',
        theory: [
          { label: 'Term structure', tag: COLORS.amber, def: 'The relationship between IV across different expirations — the "vol curve".', practical: 'In normal markets, near-term IV > far-term (contango). In panics, this flips (backwardation) — near-term IV spikes highest as demand for near-term puts explodes.', formula: 'Normal: near IV > far | Panic: near IV >> far' },
          { label: 'Impact on calendars', tag: COLORS.purple, def: 'Calendar P&L depends heavily on term structure.', practical: 'Contango (normal): near decays faster — calendar profits as expected. Backwardation (panic): near option gains value vs far, potentially turning the calendar into a loser.', formula: 'Check term structure before entering calendars' },
          { label: 'Diagonal edge', tag: COLORS.teal, def: 'By using different strikes, you add a directional component to the time-decay edge.', practical: 'PMCC = bullish diagonal. Bearish diagonal: buy near-term put OTM, sell far-term put ATM. Mix any directional bias with time-decay income.', formula: 'Diagonal = calendar + directional component' },
        ],
        quiz: [
          { q: 'The vol term structure is in backwardation (near-term IV > far-term). How does this affect your calendar?', opts: ['It helps — near-term decays faster', 'It hurts — your short near-term option becomes relatively more expensive vs long far-term', 'No effect', 'Depends on delta'], ans: 1, explain: 'In backwardation, near-term IV spikes higher than far. Your short near-term option becomes MORE expensive relative to long far-term — the opposite of what you need. Wait for contango to return before entering calendars.' },
        ]
      },
      {
        title: 'Entry in low IVR',
        theory: [
          { label: 'IVR rule for calendars', tag: COLORS.amber, def: 'Enter calendars when IVR < 30% — the opposite of condors and spreads.', practical: 'In low-IV, premiums are thin for selling. But calendars rely on the differential in time decay AND potential IV expansion — not on selling expensive premium outright.', formula: 'Calendar entry: IVR < 30% | Condor entry: IVR > 35%' },
          { label: 'Ideal setup', tag: COLORS.teal, def: 'Stock near a key technical level, low IV, expecting consolidation then a vol pickup.', practical: 'SPY at $540 at its 200-day MA with VIX at 13. Enter a $540 calendar: sell 30-day call, buy 60-day call. If SPY consolidates and IV rises, profit from both theta differential and vega expansion.', formula: 'Profit = theta edge + vega expansion' },
        ],
        quiz: [
          { q: 'IVR is 8% on SPY (near historic lows). Which strategy is most appropriate?', opts: ['Iron condor — sell both wings', 'Bull put spread — collect credit', 'Calendar spread — profit from theta differential and likely IV expansion', 'Short strangle — undefined risk, high credit'], ans: 2, explain: 'In low IVR, premium selling strategies are unattractive — you\'re selling cheap options for minimal credit. Calendars are the exception: they benefit from the theta differential AND likely IV expansion from current historic lows.' },
        ]
      },
    ]
  },
  {
    id: 5, title: 'Ratio & back spreads', subtitle: 'Asymmetric structures',
    color: COLORS.pink, icon: '5',
    desc: 'Sell more than you buy (ratio) or buy more than you sell (back spread). Kinked P&L curves with unique risk profiles — for experienced traders only.',
    lessons: [
      {
        title: '1×2 ratio spread',
        pnlType: 'bps',
        pnlParams: { stock: 540, shortStrike: 550, longStrike: 540, premium: 1.5 },
        lineColor: COLORS.pink.border,
        theory: [
          { label: 'Structure', tag: COLORS.pink, def: 'Buy 1 option, sell 2 options at a different strike. Often done for a credit.', practical: 'Buy 1 SPY $540 call + sell 2 SPY $550 calls. If the credit from 2 short calls exceeds 1 long call cost, entered for a net credit. Profits if SPY moves modestly toward $550.', formula: '1 long : 2 short = ratio spread' },
          { label: 'P&L kink', tag: COLORS.coral, def: 'Profits up to the short strike cluster, then loses above it. The kink is the danger zone.', practical: 'Max profit when SPY is exactly at $550 at expiry. Below $540: all expire worthless, keep credit. Above $550: one naked short call remains — losses accelerate.', formula: 'Max profit at short strike at expiry' },
          { label: 'Risk beyond strikes', tag: COLORS.coral, def: 'Above both short strikes you have a net short position — unlimited upside risk.', practical: 'This is why ratio spreads are for experienced traders only. An overnight SPY gap-up on a surprise event can cause severe losses. Always have a defined mental stop.', formula: 'Never use in high-momentum trending markets' },
        ],
        quiz: [
          { q: '1×2 call ratio: buy $540 call, sell 2× $550 calls. SPY rallies to $575 at expiry. Approximate P&L?', opts: ['+$1,500', '−$1,500+ (net short 1 call above $550)', '+$500', 'Breakeven'], ans: 1, explain: 'Above $550: long $540 call = +$35. Short 2× $550 calls = −$50 total. Net = −$15 × 100 = −$1,500, minus any credit received at entry. Ratio spreads above the short strike cluster can lose severely.' },
        ]
      },
      {
        title: 'Back spread (reverse ratio)',
        pnlType: 'butterfly',
        pnlParams: { stock: 540, longStrike: 520, strike: 540, longCall: 560, premium: 2.5 },
        lineColor: COLORS.pink.border,
        theory: [
          { label: 'Structure', tag: COLORS.pink, def: 'Sell 1 option, buy 2 options further OTM. Usually entered for a credit or small debit.', practical: 'Sell 1 SPY $540 call + buy 2 SPY $555 calls. Net: you have a long call above $555 with no extra risk. Profits from a big directional move.', formula: '1 short : 2 long = back spread' },
          { label: 'Profit profile', tag: COLORS.teal, def: 'Limited loss in the middle, accelerating profit on a big move in the right direction.', practical: 'If SPY sits at $540–$554 at expiry, you lose the small debit. But if SPY surges above $570, the back spread profits exponentially from the net long position.', formula: 'Long gamma, long vega' },
          { label: 'When to use', tag: COLORS.amber, def: 'Expecting a large directional move. Best in low IVR (options are cheap to buy).', practical: 'Pre-earnings in low IV: put back spread (sell 1 ATM put, buy 2 OTM puts). If stock crashes, profit heavily. If stays flat, lose small debit.', formula: 'Back spread = buy volatility cheaply in low IVR' },
        ],
        quiz: [
          { q: 'Put back spread: sell 1 $540 put, buy 2 $525 puts for $1.00 net credit. When does this profit most?', opts: ['SPY stays at $540', 'SPY falls sharply below $510', 'SPY rises to $560', 'SPY moves to $530'], ans: 1, explain: 'Below $525, your 2 long puts gain value faster than the 1 short put — profits accelerate as SPY falls sharply. Near $525–$540 is max loss zone. The back spread loves a crash.' },
        ]
      },
      {
        title: 'Payoff diagram fluency',
        theory: [
          { label: 'Reading kinks', tag: COLORS.pink, def: 'Multi-leg spreads create kinks at each strike. Count the kinks = count the active strike prices.', practical: '2 kinks = vertical spread. 3 kinks = butterfly or ratio. 4 kinks = condor. Flat regions = max profit or max loss zones at the extremes.', formula: '# kinks = # of distinct strike prices used' },
          { label: 'Slope analysis', tag: COLORS.purple, def: 'A rising slope = net long delta. A falling slope = net short delta. Flat = delta neutral at that region.', practical: 'Butterfly: flat below lower strike, rising to peak at middle, falling after peak, flat above upper. Three kinks, two flat extremes, one peak.', formula: 'Slope = net delta at that price region' },
          { label: 'Sketch before trading', tag: COLORS.teal, def: 'Before entering any complex trade, sketch the P&L from memory. Can\'t sketch it = don\'t trade it.', practical: 'Mark strikes. Draw max profit and max loss zones. Connect with lines. Verify shape matches your intended trade. This catches errors before they cost real money.', formula: 'Sketch → verify → trade' },
        ],
        quiz: [
          { q: 'A P&L diagram has 4 kinks and two flat regions (max profit in middle, max loss on ends). What structure is this?', opts: ['Vertical spread', 'Straddle', 'Iron condor or iron butterfly', 'Ratio spread'], ans: 2, explain: '4 kinks = 4 distinct strikes. Two flat regions (profit in middle, loss on ends) = iron condor (wide profit tent) or iron butterfly (narrow profit peak). Both share this 4-strike signature.' },
        ]
      },
      {
        title: 'When to use each',
        theory: [
          { label: 'High IVR + neutral', tag: COLORS.teal, def: 'Sell premium → iron condor, vertical spreads, short strangle.', practical: 'Theta edge + IV reversion. Defined risk preferred. Target 30–45 DTE, 16-delta shorts, 50% profit close.', formula: 'IVR > 35% + range-bound = sell premium' },
          { label: 'Low IVR + big move expected', tag: COLORS.amber, def: 'Buy volatility → back spreads, straddles, calendar spreads.', practical: 'Cheap options, long vega, expect a catalyst. Back spread = directional. Straddle = non-directional. Enter before the IV spike.', formula: 'IVR < 20% + expected event = buy vol' },
          { label: 'High IVR + directional conviction', tag: COLORS.coral, def: 'Sell ratio spread → collect large credit, benefit if stock moves favorably.', practical: 'Sell 1, sell 2 at different strikes. Max profit at short strike cluster. Dangerous beyond — use only with strong directional conviction and tight stops.', formula: 'High IV + strong directional view = ratio' },
          { label: 'Moderate IVR + defined income', tag: COLORS.purple, def: 'Vertical spreads or PMCC → reliable defined-risk income generation.', practical: 'The workhorse strategy. 30–45 DTE, 20-delta short strikes, 50% profit target. The strategy most traders should use most of the time.', formula: 'IVR 30–50% + income goal = verticals' },
        ],
        quiz: [
          { q: 'IVR is 12%, you expect a large SPY move from FOMC. Which structure fits best?', opts: ['Iron condor — sell both wings', 'Long straddle or put back spread — buy volatility cheaply', 'Short strangle — collect premium', 'Bull put spread — collect credit'], ans: 1, explain: 'Low IVR = cheap options. Long straddle or back spread buys volatility cheaply, then profits from the large move. Selling premium in 12% IVR collects almost nothing for full directional risk.' },
        ]
      },
    ]
  },
  {
    id: 6, title: 'Butterflies & condor variants', subtitle: 'Precision income trades',
    color: COLORS.blue, icon: '6',
    desc: 'Pin risk, broken wings, zero-risk sides. The most surgical options structures — require precise price prediction but offer exceptional risk/reward when you\'re right.',
    lessons: [
      {
        title: 'Long call butterfly',
        pnlType: 'butterfly',
        pnlParams: { stock: 540, longStrike: 525, strike: 540, longCall: 555, premium: 2.4 },
        lineColor: COLORS.blue.border,
        theory: [
          { label: 'Structure', tag: COLORS.blue, def: 'Buy 1 lower call + sell 2 middle calls + buy 1 upper call. Same expiry. Net debit.', practical: 'Buy $525 call + sell 2× $540 call + buy $555 call. Net debit of ~$2.40 ($240). Max profit if SPY closes exactly at $540 at expiry.', formula: 'Debit = lower − 2 × middle + upper call cost' },
          { label: 'Max profit', tag: COLORS.teal, def: '(Wing width − net debit) × 100 if SPY pins the middle strike.', practical: 'Wing width = $15. Max profit = ($15 − $2.40) × 100 = $1,260. Occurs only if SPY closes right at $540. High reward, narrow requirement.', formula: 'Max profit = (width − debit) × 100' },
          { label: 'Max loss', tag: COLORS.coral, def: 'Net debit × 100. Occurs below lower strike or above upper strike.', practical: 'Max loss = $240 (the debit paid). This is known at entry — perfect risk definition. No surprises, no adjustments needed if position reaches max loss.', formula: 'Max loss = debit × 100' },
        ],
        quiz: [
          { q: 'Long butterfly: buy $525/$540/$555 calls for $2.40 net debit. SPY expires at $542. Approximate P&L?', opts: ['+$1,260', '+$960', '+$200', '−$240'], ans: 1, explain: 'At $542: $525 call = $17, sell 2× $540 calls = −$4 total, $555 call = $0. Net option value = $13. Minus $2.40 debit = $10.60 × 100 = $1,060. Near max profit. Exact at $540 = $1,260.' },
        ]
      },
      {
        title: 'Broken wing butterfly',
        pnlType: 'bwb',
        pnlParams: { stock: 540, longStrike: 535, shortStrike: 545, longCall: 560, premium: 0.9 },
        lineColor: COLORS.blue.border,
        theory: [
          { label: 'Structure', tag: COLORS.blue, def: 'Asymmetric butterfly — wider wing on one side. Can be entered for a credit (not debit).', practical: 'Buy $535 put + sell 2× $545 put + buy $560 put (skipped strikes). The asymmetry creates a credit AND eliminates risk on one side entirely.', formula: 'Asymmetric wings = credit + zero risk one side' },
          { label: 'The zero-risk side', tag: COLORS.teal, def: 'Above the upper long strike: collect credit with zero additional loss.', practical: 'If SPY rallies above $560, all puts expire worthless and you keep the credit. Zero loss above $560. Risk only exists between $535 and $545 (the double short zone).', formula: 'Credit + zero risk above upper long strike' },
          { label: 'Why use it', tag: COLORS.amber, def: 'Bullish bias + income. Collect a credit with risk only on the downside.', practical: 'Replaces a bull put spread with better risk/reward in the right conditions. In rising or flat markets, BWBs can outperform pure premium selling because they require no movement to be profitable.', formula: 'BWB = directional bias + defined downside only' },
        ],
        quiz: [
          { q: 'BWB: buy $535 put, sell 2× $545 put, buy $560 put for $0.90 credit. SPY stays at $548 at expiry. P&L?', opts: ['−$90 (BWBs always lose if SPY doesn\'t hit peak)', '+$90 — all puts OTM above $560, keep credit', '+$180', '−$900'], ans: 1, explain: 'At $548, all puts are OTM. All expire worthless. You keep the $0.90 credit = +$90. This is the BWB\'s power — if SPY stays flat or rises, you collect a credit for free. Risk only below $545.' },
        ]
      },
      {
        title: 'Iron butterfly',
        pnlType: 'ic',
        pnlParams: { stock: 540, shortStrike: 540, longStrike: 520, premium: 8.0, shortCall: 540, longCall: 560, callPremium: 0.5 },
        lineColor: COLORS.blue.border,
        theory: [
          { label: 'Structure', tag: COLORS.blue, def: 'Sell ATM straddle + buy OTM wings. Net credit.', practical: 'Sell $540 call + sell $540 put + buy $520 put + buy $560 call. Much higher credit than iron condor because you\'re selling ATM options at maximum theta and vega.', formula: 'Iron butterfly = short straddle + long wings' },
          { label: 'vs Iron condor', tag: COLORS.purple, def: 'Iron butterfly: higher credit, narrow profit tent. Iron condor: lower credit, wide profit tent.', practical: 'Iron butterfly collects ~$8–$10 on SPY vs $4–$6 for a condor. But the profit zone is just the ATM strike ± a few dollars. SPY must stay nearly perfectly still.', formula: 'Higher credit ↔ narrower profit zone' },
          { label: 'Management', tag: COLORS.amber, def: 'Close at 25–30% profit. Enter at 14–21 DTE. Never hold to expiry.', practical: 'Tent is too narrow to let theta work fully before gamma danger kicks in. Iron butterflies are entered closer to expiry for maximum theta, closed quickly at 25% profit or 7 DTE.', formula: 'Target: 25% profit | Exit: 7 DTE max' },
        ],
        quiz: [
          { q: 'Iron butterfly vs iron condor, same SPY underlying. Which has higher maximum profit?', opts: ['Iron condor — more strikes, more credit', 'Iron butterfly — sells ATM options, collects more credit', 'They are identical', 'Depends on IV'], ans: 1, explain: 'Iron butterfly sells ATM options (highest theta and vega) = significantly more credit than a condor. Trade-off: the profit zone is extremely narrow (a point, not a range), while the condor has a wide forgiving tent.' },
        ]
      },
      {
        title: 'Butterfly vs iron condor',
        theory: [
          { label: 'Iron condor', tag: COLORS.purple, def: 'Wide profit zone, moderate credit, higher POP. Best in moderately elevated IV.', practical: 'SPY needs to stay in a $30–$40 range. Forgiving entry. More adjustments available. 30–45 DTE entry window.', formula: 'Wide tent | Moderate credit | High POP' },
          { label: 'Long butterfly', tag: COLORS.blue, def: 'Narrow profit zone (peaks at body strike), net debit, defined max loss = debit.', practical: 'Best if you predict SPY will be very near a specific price in 30 days. High reward-to-risk if correct. Very unforgiving — SPY must pin near the body.', formula: 'Narrow tent | Debit | High R:R if correct' },
          { label: 'Iron butterfly', tag: COLORS.teal, def: 'Highest credit, narrowest tent, most aggressive. 14–21 DTE.', practical: 'For experienced traders who can predict short-term range with high confidence. Not a beginner strategy. Requires nearly perfect price prediction.', formula: 'Max credit | Narrowest tent | Expert level' },
          { label: 'When to use which', tag: COLORS.amber, def: 'IVR > 40%, SPY wide range → condor. IVR > 40%, SPY expected to pin → iron butterfly. Low IV, specific price target → long butterfly.', practical: 'Master the condor first. Butterflies require precise price prediction — add them after 20+ successful condor trades under your belt.', formula: 'Condor first → butterfly after experience' },
        ],
        quiz: [
          { q: 'IVR is 45%, you believe SPY will be range-bound but can\'t predict an exact level. Which fits?', opts: ['Long butterfly — precise price target needed', 'Iron butterfly — too narrow', 'Iron condor — wide profit zone, elevated IV, range-bound thesis matches', 'Long straddle — buy volatility'], ans: 2, explain: 'Iron condor: IVR > 35% (good for selling), range-bound thesis, wide profit tent (forgiving). Butterflies require near-exact price prediction. Straddles buy vol — wrong direction for a range-bound thesis.' },
        ]
      },
    ]
  },
  {
    id: 7, title: 'Portfolio & risk management', subtitle: 'Trading like a pro',
    color: COLORS.green, icon: '7',
    desc: 'Aggregate delta, theta, vega across all positions. Hedge your RRSP/TFSA equity holdings. Build a trade journal that generates real edge over time.',
    lessons: [
      {
        title: 'Portfolio-level Greeks',
        theory: [
          { label: 'Net delta', tag: COLORS.green, def: 'Sum of all position deltas across your entire account.', practical: '200 shares of NVDA (+200 delta) + bull put spread on SPY (+30 delta) + short strangle (−15 delta) = net delta +215. You\'re significantly long the market.', formula: 'Net delta = sum of all position deltas' },
          { label: 'Net theta', tag: COLORS.teal, def: 'Total daily theta income across all positions.', practical: '3 iron condors + 2 bull put spreads might generate +$45/day net theta. That\'s $225/week in premium decay working for you — before any directional move.', formula: 'Target: positive net theta as premium seller' },
          { label: 'Net vega', tag: COLORS.amber, def: 'Total vega exposure — P&L change per 1% IV move across all positions.', practical: 'As a premium seller, you should have net negative vega. Net vega −$200 = a 1% IV spike costs $200 in paper losses. Monitor and don\'t over-concentrate short vega.', formula: 'Premium sellers: target net short vega' },
          { label: 'Daily monitoring', tag: COLORS.purple, def: 'Check portfolio Greeks every morning before market open.', practical: 'thinkorswim: Monitor tab → Position Statement → aggregate Greeks. If net delta is too high after an overnight move, consider a hedge. Correct positioning: positive theta, negative vega.', formula: 'Daily check: delta, theta, vega totals' },
        ],
        quiz: [
          { q: 'Your portfolio has net delta +350. SPY drops $5. Approximate P&L impact from delta alone?', opts: ['+$1,750', '−$1,750', '+$350', 'No impact'], ans: 1, explain: 'Net delta +350 × $5 SPY drop × 1 = −$1,750. Large positive delta positions get hurt badly in market downturns. This is why monitoring portfolio delta is critical.' },
          { q: 'As a premium seller, should net portfolio vega be positive or negative?', opts: ['Positive — benefit from IV spikes', 'Negative — benefit from IV contraction after selling elevated premium', 'Zero — always hedge vega completely', 'Vega doesn\'t matter at portfolio level'], ans: 1, explain: 'Premium sellers are short vega — they profit when IV falls toward the mean after selling elevated premium. Net negative vega means the portfolio profits as IV drops. IV spikes create paper losses, which is why position sizing matters.' },
        ]
      },
      {
        title: 'Hedging with puts & collars',
        theory: [
          { label: 'Protective put', tag: COLORS.green, def: 'Buy an OTM put on a holding to cap downside.', practical: 'Own NVDA shares in your TFSA. Buy a 6-month 20%-OTM put for $400. If NVDA crashes 40%, the put pays out. Insurance against catastrophic loss on a concentrated position.', formula: 'Max loss = current price − strike + put cost' },
          { label: 'Zero-cost collar', tag: COLORS.teal, def: 'Buy a protective put + sell a covered call at the same cost. Net zero.', practical: 'Own SPY at $540. Buy $510 put for $3.20. Sell $560 call for $3.20. Net: $0 cost. Capped upside at $560, protected downside at $510. Free insurance.', formula: 'Put cost = call credit → net zero cost' },
          { label: 'Risk reversal', tag: COLORS.purple, def: 'Sell OTM put, buy OTM call (or reverse). Express directional view at zero/low cost.', practical: 'Bullish on SPY: sell $520 put, buy $560 call. If SPY rises you profit. If SPY falls below $520 you take on losses. Synthetic long position at near-zero cost.', formula: 'Bullish: sell put + buy call | Bearish: reverse' },
          { label: 'Portfolio hedge sizing', tag: COLORS.amber, def: 'Hedge 20–30% of net portfolio delta with options.', practical: 'Portfolio net delta +500. Buy SPY put spreads covering 100–150 delta worth of downside protection. Cost ~0.5–1% of portfolio value for meaningful downside coverage.', formula: 'Hedge: 20–30% of net portfolio delta' },
        ],
        quiz: [
          { q: 'You hold $80,000 of NVDA, AMZN, and META in your TFSA. How could you hedge downside without selling shares?', opts: ['Do nothing — long-term holdings don\'t need hedging', 'Buy SPY puts or put spreads — they increase in value if your tech holdings fall in a market downturn', 'Sell covered calls on each position', 'Buy more shares to lower cost average'], ans: 1, explain: 'SPY puts serve as portfolio insurance — when the broad market drops, your tech holdings typically fall too, and SPY puts increase in value to offset losses. A 2% OTM put spread costing 0.5% of portfolio can protect against a 10–20% drawdown.' },
        ]
      },
      {
        title: 'Trade journal & expectancy',
        theory: [
          { label: 'What to log', tag: COLORS.green, def: 'Every trade: ticker, strategy, strikes, expiry, entry credit/debit, max loss, target, exit, P&L, reason closed.', practical: 'Without a journal you cannot learn from mistakes. With it, you identify patterns: which strategies work in which IVR, which underlyings give best fills, where loss management needs work.', formula: 'Log everything — wins and losses equally' },
          { label: 'Expectancy formula', tag: COLORS.teal, def: 'Win rate alone is misleading. Expectancy = (win rate × avg win) − (loss rate × avg loss).', practical: '80% win rate means nothing if avg loss is 5× avg win. A 60% win rate with avg win $300 and avg loss $400 gives expectancy = $180 − $160 = +$20/trade. Positive = edge.', formula: 'E = (WR × AW) − (LR × AL)' },
          { label: 'Strategy breakdown', tag: COLORS.amber, def: 'Track P&L by strategy type, not just total account P&L.', practical: 'You might find condors have positive expectancy but short strangles don\'t — for you, in your market conditions. That data is worth thousands in avoided future mistakes.', formula: 'Separate P&L by strategy type monthly' },
          { label: 'Applying to your portfolio', tag: COLORS.purple, def: 'Use options to enhance returns on your RRSP/TFSA equity holdings — not replace them.', practical: 'SMH (20% RRSP), GOOGL (10%), NVDA (TFSA) — sell covered calls when IVR is elevated. Use bull put spreads for new bullish entries. Use collars to hedge concentrated positions.', formula: 'Target: 2–4% annual enhancement on equity holdings' },
        ],
        quiz: [
          { q: 'Over 30 trades: win rate 70%, avg win $180, avg loss $520. What is your expectancy per trade?', opts: ['+$126 (positive — keep trading)', '−$30 (negative — needs adjustment)', '+$52', '+$180'], ans: 1, explain: 'Expectancy = (0.70 × $180) − (0.30 × $520) = $126 − $156 = −$30/trade. Negative despite 70% win rate — losses are too large. Fix: tighten loss management, use 200% credit stop strictly.' },
          { q: 'How can options complement your RRSP holdings in SMH and GOOGL?', opts: ['Replace them with option positions', 'Sell covered calls when IVR > 35% to generate income; use protective puts before major events', 'Only buy puts to hedge — never sell', 'Options are too complex for registered accounts'], ans: 1, explain: 'CCs on SMH or GOOGL generate 2–4% monthly income in high-IV environments. This lowers cost basis over time. Add protective puts before known risk events. Enhances your long-term equity strategy without selling core holdings.' },
        ]
      },
      {
        title: 'Applying to your holdings',
        theory: [
          { label: 'RRSP: SMH & GOOGL', tag: COLORS.green, def: 'Sell covered calls on your largest positions when IVR > 35%.', practical: 'SMH at $220: sell 30-DTE $230 call for ~$3.50 when IVR is elevated. $350/month per contract = ~$4,200/year of income on top of capital appreciation.', formula: 'CC income × 12 ≈ annual enhancement %' },
          { label: 'TFSA: NVDA, AMZN, META', tag: COLORS.teal, def: 'Covered calls on single stocks with high IV. Bull put spreads for new index entries.', practical: 'NVDA IV is often 50–70% — ideal CC selling. Sell 20-delta calls at 30 DTE. Bull put spreads on QQQ/SPY instead of buying shares directly for new positions.', formula: 'High-IV single stocks = best CC candidates' },
          { label: 'Downside protection', tag: COLORS.amber, def: 'When portfolio delta is very high after a rally, add SPY puts or zero-cost collars.', practical: 'After a 20% portfolio gain, risk is elevated. A $5 wide SPY put spread for $1.50 insures $5 of downside. Buy enough to cover 20–30% of your net portfolio delta.', formula: 'Hedge size = 20–30% of net portfolio delta' },
          { label: 'Long-term compounding', tag: COLORS.purple, def: 'Options should add 2–4% annually to returns — compounded over 20 years, this materially accelerates retirement.', practical: 'With $80K total (RRSP + TFSA): target $2,400–$3,200 in annual option income. That\'s 3–4 CC/spread trades per month on existing holdings. Compounded at retirement age 65.', formula: '2–4% option income + 8–10% equity = retirement acceleration' },
        ],
        quiz: [
          { q: 'You own 200 shares of SMH at $220. IVR is 52%. What is the logical next step?', opts: ['Buy puts to hedge immediately', 'Sell 2 CC contracts at the 20-delta strike (~$235) for 30 DTE to collect premium', 'Sell the position and buy options instead', 'Wait for IVR to drop first'], ans: 1, explain: 'IVR 52% = elevated premium environment. Selling 2 CC contracts on 200 SMH shares at the 20-delta strike maximises income. 20-delta gives ~80% probability of not being called away while collecting meaningful premium.' },
        ]
      },
    ]
  },
]
