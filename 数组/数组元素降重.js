
function unique(array) {
    return array.filter((item,index, arr) => arr.indexOf(item) === index) 
}

// ES6
let list = [...new Set([1,1,2,3,44,44])] 