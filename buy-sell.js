function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        if (price < minPrice) {
            minPrice = price;  // Update min price
        } else if (price - minPrice > maxProfit) {
            maxProfit = price - minPrice;  // Update max profit
        }
    }
    return maxProfit;
}
