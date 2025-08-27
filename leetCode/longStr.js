/**
 * @param {string} s
 * @return {number}
 */
 var lengthOfLongestSubstring = function(s) {
     let str = ""
    let len = s.length
    let maxLen = 0
        for(let i = 0; i < len; i++) {
            if(str.indexOf(s[i]) == -1) {
                str += s[i]
                maxLen = Math.max(maxLen,str.length)
            } else {
            
                maxLen = str.length > maxLen ? str.length : maxLen
                str += s[i]
                str = str.slice(str.indexOf(s[i]) + 1)
            }
        }
        maxLen = str.length > maxLen ? str.length : maxLen
        return maxLen
};

console.log(lengthOfLongestSubstring("dvdf"))