function isObject(originValue) {
    return originValue && (typeof originValue === "function" || typeof originValue === "object")
}

function deepClone(originValue) {
    if(typeof originValue === "function") {
        return originValue
    }
    if(!isObject(originValue)) {
        return originValue
    }
    let newObject = Array.isArray(originValue) ? [] : {}
    for (const key in originValue) {
        newObject[key] = deepClone(originValue[key])
    }
    return newObject 
}