

type Curried<A, R> =  A extends [] ? () => R : 
A extends [infer Arg] ? 
(params: Arg) => R : 
A extends [infer Arg, ...infer Rest] ?  (params: Arg, ...rest: Rest) => Curried<Rest, R> : never


declare function curry<A extends any[], R> (fn: (...args: A) => R): Curried<A, R>


function sum(a: number, b: string, c: boolean) {
    return a + b
}

const res = curry(sum)