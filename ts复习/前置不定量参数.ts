



const JsType: jsTypeName[] = [
    'number',
    'boolean',
    'symbol',
    'function',
    'object',
    'undefined',
    'bigint'
]
type JsTypeMap = {
    'number': number
    'boolean': boolean
    'symbol': symbol
    'function': Function,
    'object': object
    'undefined': undefined
    'bigint': bigint
}

type jsTypeName = keyof JsTypeMap
type ArgsType<T extends jsTypeName[]> = {
    [I in keyof T]: JsTypeMap[T[I]]
} 
declare function addImpl<T extends jsTypeName[]>(
    ...args: [
        ...T,
        (...args: ArgsType<T>) => any
    ]
): void

addImpl('number', 'boolean', 'number', (a, b, c) => {})