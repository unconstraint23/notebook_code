

function deepClone(originValue, map = new WeakMap()) {
    if(typeof originValue === "function") {
        return originValue
    } 
    if(map.has(originValue)) {
        return map.get(originValue)
    }
    const newValue = Array.isArray(originValue) ?  [] : {}
    map.set(originValue,newValue)
    for (const key in originValue) {
        newValue[key] = deepClone(originValue[key], map)
    }
    return newValue
}

function deepClone2(data, map = new WeakMap()) {
    if(map.has(data)) {
        return map.get(data)
    }
    const newValue = Array.isArray(data) ? [] : {}
    map.set(data, newValue)
    for (const key in data) {
        newValue[key] = deepClone2(data[key])
    }
    return newValue
}