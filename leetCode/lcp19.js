var minimumOperations = function(leaves) {
    let n = leaves.length
    let dp = new Array(n).fill().map(() => new Array(3))
    dp[0][0] = leaves[0] === 'r' ? 0 : 1
    dp[0][1] = dp[0][2] = dp[1][2] = Number.MAX_SAFE_INTEGER
    
    for(let i = 1; i < n; i++) {
        let isY = leaves[i] === "y" ? 1 : 0
        let isR = leaves[i] === "r" ? 1 : 0
        dp[i][0] = dp[i-1][0] + isY
        dp[i][1] = Math.min(dp[i-1][1], dp[i-1][0]) + isR
        if(i >= 2) {
            dp[i][2] = Math.min(dp[i-1][2],dp[i-1][1]) + isY
        }
    }
    console.log(dp)
    return dp[n-1][2]
};
minimumOperations("rrryyyrryyyrr")