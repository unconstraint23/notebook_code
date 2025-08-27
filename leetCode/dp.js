// var minDistance = (word1, word2) => {

//     let dp = Array.from(new Array(word1.length + 1), () => Array(word2.length+1).fill(0));
//     console.log(dp);
//        for(let i = 1; i <= word1.length; i++) {
//         dp[i][0] = i; 
//     }

//     for(let j = 1; j <= word2.length; j++) {
//         dp[0][j] = j;
//     }
//    for(let i = 1; i <= word1.length + 1; i++) {
//        for(let j = 1; j <= word2.length + 1; j++) {
//            if(word1[i - 1] === word2[j - 1]) {
//                dp[i][j] = dp[i - 1][j - 1];
//            } else {
//                dp[i][j] = Math.min(dp[i-1][j],dp[i-1][j-1],dp[i][j-1]) + 1
//            }
//        }
//    }
//    return dp[word1.length + 1][word2.length + 1];
// };
// const minDistance = function(word1, word2) {
//     let dp = Array.from(Array(word1.length + 1), () => Array(word2.length+1).fill(0));

//     for(let i = 1; i <= word1.length; i++) {
//         dp[i][0] = i; 
//     }

//     for(let j = 1; j <= word2.length; j++) {
//         dp[0][j] = j;
//     }

//     for(let i = 1; i <= word1.length; i++) {
//         for(let j = 1; j <= word2.length; j++) {
//             if(word1[i-1] === word2[j-1]) {
//                 dp[i][j] = dp[i-1][j-1];
//             } else {
//                 dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + 1);
//             }
//         }
//     }
    
//     return dp[word1.length][word2.length];
// };
// minDistance("horse","ros")

var massage = function(nums) {
    if(!nums.length || nums.length === 1) return nums[0] || 0
    let dp = new Array(nums.length + 1).fill(0)

    for(let i = 2; i <= nums.length; i++) {
        dp[i] = Math.max(dp[i - 2] + nums[i - 2],dp[i-1])
        
    }
    console.log(dp)
    return dp[nums.length]
};
// massage([1,2,3,1])
var uniquePathsWithObstacles = function(obstacleGrid) {
    
    let m = obstacleGrid.length
    let n = obstacleGrid[0].length
    let dp = new Array(m).fill(new Array(n).fill(0))
    // const m = obstacleGrid.length
    // const n = obstacleGrid[0].length
    // const dp = Array(m).fill().map(item => Array(n).fill(0))
    console.log(dp)
    for (let i = 0; i < m && obstacleGrid[i][0] === 0; ++i) {
        dp[i][0] = 1
    }
    
    for (let i = 0; i < n && obstacleGrid[0][i] === 0; ++i) {
        dp[0][i] = 1
    }
    console.log(dp)
    for(let i = 1; i < m; i++) {
        for(let j = 1; j < n; j++) {
           
                dp[i][j] = obstacleGrid[i][j] !== 1 ? dp[i - 1][j] + dp[i][j-1] : 0
            
        }

    }
    // console.log(dp)
    console.log(dp[m - 1][n - 1]) 
    return dp[m-1][n-1]
};
var uniquePathsWithObstacles2 = function(obstacleGrid) {
    const m = obstacleGrid.length
    const n = obstacleGrid[0].length
    const dp = Array(m).fill().map(item => Array(n).fill(0))
    console.log(dp)
    for (let i = 0; i < m && obstacleGrid[i][0] === 0; ++i) {
        dp[i][0] = 1
    }
    
    for (let i = 0; i < n && obstacleGrid[0][i] === 0; ++i) {
        dp[0][i] = 1
    }
    console.log(dp)
    for (let i = 1; i < m; ++i) {
        for (let j = 1; j < n; ++j) {
            dp[i][j] = obstacleGrid[i][j] === 1 ? 0 : dp[i - 1][j] + dp[i][j - 1]
        }
    }
    console.log(dp[m - 1][n - 1]) 
    return dp[m - 1][n - 1]
};

uniquePathsWithObstacles([[0],[1]])
// console.log(Array(2).fill().map(item => Array(1).fill(0)))
// console.log(new Array(2).fill(new Array(1).fill(0)))