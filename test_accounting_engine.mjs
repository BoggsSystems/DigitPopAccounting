import AiNativeLedger from './src/ledger.js';

const ledger = new AiNativeLedger();

console.log('\n📊 DigitPop Platform — AI-Native Accounting Engine Test Suite');
console.log('🏦 Company: Boggs Systems Corporation (acct_1TY6NwL8bMWh8HQJ)');

// Simulate Sale Event 1: Opportunity OS Pro Pass + Book Bundle ($53.09 USD)
ledger.recordSaleEvent({
  transactionId: 'ch_3N1x45L8bMWhBHQJ01',
  grossAmount: 53.09,
  stripeFee: 1.84,
  aiCogsCost: 0.25,
  videoId: 'video_sora2_bavaria',
  videoTitle: '5-Day Luxury Bavarian Alps Vacation & Castle Tour (60s Commercial)',
  customerEmail: 'jeff_boggs@hotmail.com'
});

// Simulate Sale Event 2: Luxury Bavarian Castle Vacation Package ($1,998.00 USD)
ledger.recordSaleEvent({
  transactionId: 'ch_3N1x99L8bMWhBHQJ02',
  grossAmount: 1998.00,
  stripeFee: 58.24,
  aiCogsCost: 1.25,
  videoId: 'video_sora2_bavaria_full',
  videoTitle: '5-Day Luxury Bavarian Alps Vacation & Castle Tour (60s Full Commercial)',
  customerEmail: 'customer_vip@example.com'
});

// Generate Real-Time Income Statement (P&L)
const pnl = ledger.generateIncomeStatement();
console.log('\n============================================================');
console.log(`📈 REAL-TIME P&L STATEMENT — ${pnl.companyName}`);
console.log('============================================================');
console.log(`  • Gross Sales Revenue  : +$${pnl.totalRevenue.toFixed(2)} USD`);
console.log(`  • Stripe Merchant Fees : -$${pnl.cogs.stripeMerchantFees.toFixed(2)} USD`);
console.log(`  • AI Compute GPU COGS  : -$${pnl.cogs.aiComputeGpuCost.toFixed(2)} USD`);
console.log(`  • Net Corporate Income : +$${pnl.netIncome.toFixed(2)} USD`);
console.log(`  • Overall Net Margin   : ${pnl.overallProfitMargin}% NET PROFIT`);
console.log('============================================================\n');
