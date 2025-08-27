/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */

// https://leetcode.cn/problems/hua-dong-chuang-kou-de-zui-da-zhi-lcof/
 var maxSlidingWindow = function(nums, k) {
    let maxArr = []
    let len = nums.length
   
    for(let i = 0; i + k <= len; i ++ ) {
       let curMax = nums[i]
       console.log(nums.slice(i,i+k));
      for(let j = i + 1; j < i + k; j++ ) {
          curMax = Math.max(curMax,nums[j])
      }
      maxArr.push(curMax)
    }
  
    return maxArr
  };
var nums = [1,3,-1,-3,5,3,6,7], k = 3

 console.log(maxSlidingWindow(nums,3));  