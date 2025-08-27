var addBinary = function(a, b) {
    let sign = 0
    let res = ""
    const maxlen = Math.max(a.length,b.length)
    a = a.padStart(maxlen, "0")
    b = b.padStart(maxlen, "0")
   
    for(let i = maxlen - 1; i >= 0; i--) {
        let sum = Number(a[i]) + Number(b[i]) + sign
        
        res += (sum % 2)
        console.log(res)
        sign = Math.floor(sum / 2)
    }
    if(sign) {
        res += sign
    }
    
    return res.split("").reverse().join("")
};
console.log(addBinary("11","10"))