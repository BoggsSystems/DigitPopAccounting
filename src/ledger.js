/**
 * DigitPop AI-Native Accounting Engine & Real-Time Ledger
 *
 * Automatically records double-entry GAAP journal entries, matches AI compute COGS
 * (OpenAI Sora-2 / Google Veo) to video IDs, and outputs real-time P&L Statements
 * for Boggs Systems Corporation (acct_1TY6NwL8bMWh8HQJ).
 */

const fs = require('fs');
const path = require('path');

class AiNativeLedger {
  constructor() {
    this.entries = [];
    this.companyName = 'Boggs Systems Corporation';
    this.stripeAccountId = 'acct_1TY6NwL8bMWh8HQJ';
  }

  /**
   * Process a real-time Stripe Sale & record double-entry GAAP Journal
   */
  recordSaleEvent({ transactionId, grossAmount, stripeFee, aiCogsCost, videoId, videoTitle, customerEmail }) {
    const netMargin = grossAmount - stripeFee - aiCogsCost;
    const timestamp = new Date().toISOString();

    const journalEntry = {
      journalId: `je_${Date.now()}`,
      timestamp,
      transactionId,
      videoId,
      videoTitle,
      customerEmail,
      debits: [
        { account: '1010 - Cash & Stripe Settlement', amount: parseFloat((grossAmount - stripeFee).toFixed(2)) },
        { account: '5010 - Stripe Merchant Fees (COGS)', amount: parseFloat(stripeFee.toFixed(2)) },
        { account: '5020 - AI Compute GPU Cost (OpenAI Sora-2)', amount: parseFloat(aiCogsCost.toFixed(2)) }
      ],
      credits: [
        { account: '4010 - Shoppable Video Basket Revenue', amount: parseFloat(grossAmount.toFixed(2)) }
      ],
      unitEconomics: {
        grossRevenue: grossAmount,
        stripeFee,
        aiCogsCost,
        netProfit: parseFloat(netMargin.toFixed(2)),
        netMarginPercentage: parseFloat(((netMargin / grossAmount) * 100).toFixed(1))
      }
    };

    this.entries.push(journalEntry);
    console.log(`\n📊 [AI-Native Ledger] GAAP Journal Recorded for ${videoTitle}:`);
    console.log(`  • Gross Revenue : +$${grossAmount.toFixed(2)} USD`);
    console.log(`  • Stripe Fee    : -$${stripeFee.toFixed(2)} USD`);
    console.log(`  • AI Compute Cost: -$${aiCogsCost.toFixed(2)} USD`);
    console.log(`  • Net Profit    : +$${netMargin.toFixed(2)} USD (${journalEntry.unitEconomics.netMarginPercentage}% Net Margin!)`);

    return journalEntry;
  }

  /**
   * Generate Real-Time Income Statement (P&L)
   */
  generateIncomeStatement() {
    const totalRevenue = this.entries.reduce((acc, e) => acc + e.unitEconomics.grossRevenue, 0);
    const totalStripeFees = this.entries.reduce((acc, e) => acc + e.unitEconomics.stripeFee, 0);
    const totalAiCogs = this.entries.reduce((acc, e) => acc + e.unitEconomics.aiCogsCost, 0);
    const totalNetProfit = totalRevenue - totalStripeFees - totalAiCogs;

    return {
      companyName: this.companyName,
      stripeAccountId: this.stripeAccountId,
      period: 'Real-Time Cumulative Ledger',
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      cogs: {
        stripeMerchantFees: parseFloat(totalStripeFees.toFixed(2)),
        aiComputeGpuCost: parseFloat(totalAiCogs.toFixed(2)),
        totalCogs: parseFloat((totalStripeFees + totalAiCogs).toFixed(2))
      },
      netIncome: parseFloat(totalNetProfit.toFixed(2)),
      overallProfitMargin: totalRevenue > 0 ? parseFloat(((totalNetProfit / totalRevenue) * 100).toFixed(1)) : 0
    };
  }
}

module.exports = AiNativeLedger;
