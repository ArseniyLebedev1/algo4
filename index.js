class InvestmentOptimizer {
  max_profit_1d(stocks, budget) {
    const dp = Array(budget + 1).fill(0)
    const take = Array(budget + 1).fill(null)

    stocks.forEach((stock, index) => {
      const [cost, profit] = stock

      for (let b = budget; b >= cost; b--) {
        const newProfit = dp[b - cost] + profit
        if (newProfit > dp[b]) {
          dp[b] = newProfit
          take[b] = { index, prevBudget: b - cost }
        }
      }
    })

    let b = budget
    const selected = []

    while (take[b]) {
      selected.push(take[b].index)
      b = take[b].prevBudget
    }

    return {
      profit: dp[budget],
      selected_stocks: selected.reverse()
    }
  }
}



const optimizer = new InvestmentOptimizer()

const stocks = [
  [100, 10],
  [200, 30],
  [150, 20]
]

console.log(optimizer.max_profit_1d(stocks, 300))


maxStocksBudget = totalBudget * riskLimit

class InvestmentOptimizer {
  max_profit_2d(stocks, bondsRate, totalBudget, riskLimit) {
    const maxStocksBudget = Math.floor(totalBudget * riskLimit)

    const dp = Array(maxStocksBudget + 1).fill(0)

    stocks.forEach(([cost, profit]) => {
      for (let b = maxStocksBudget; b >= cost; b--) {
        dp[b] = Math.max(dp[b], dp[b - cost] + profit)
      }
    })

    let bestStocksInvestment = 0
    let bestProfit = 0

    for (let i = 0; i <= maxStocksBudget; i++) {
      if (dp[i] > bestProfit) {
        bestProfit = dp[i]
        bestStocksInvestment = i
      }
    }

    const bondsInvestment = totalBudget - bestStocksInvestment
    const bondsProfit = bondsInvestment * bondsRate

    return {
      stocks_amount: bestStocksInvestment,
      bonds_amount: bondsInvestment,
      profit: bestProfit + bondsProfit
    }
  }
}

const optimizer = new InvestmentOptimizer()

const stocks = [
  [100, 10],
  [200, 30],
  [150, 20]
]

console.log(
  optimizer.max_profit_2d(stocks, 0.05, 300, 0.5)
)


