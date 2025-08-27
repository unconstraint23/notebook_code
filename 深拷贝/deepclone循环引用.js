function isObject(originValue) {
    return originValue && (typeof originValue === "function" || typeof originValue === "object")
}

function deepClone(originValue,map = new WeakMap()) {
     // 判断是否是一个Set类型
  if (originValue instanceof Set) {
    return new Set([...originValue])
  }

  // 判断是否是一个Map类型
  if (originValue instanceof Map) {
    return new Map([...originValue])
  }

  // 判断如果是Symbol的value, 那么创建一个新的Symbol
  if (typeof originValue === "symbol") {
    return Symbol(originValue.description)
  }
    if(typeof originValue === "function") {
        return originValue
    }
    if(!isObject(originValue)) {
        return originValue
    }
    if (map.has(originValue)) {
      return map.get(originValue)
    }
    let newObject = Array.isArray(originValue) ? [] : {}
    for (const key in originValue) {
        newObject[key] = deepClone(originValue[key],map)
    }
    let symbolKeys = Object.getOwnPropertySymbols(originValue)
    for (const keys of symbolKeys) {
        newObject[keys] = deepClone(symbolKeys[keys],map)
    }
    return newObject 
}