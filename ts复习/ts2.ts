/**
 * 联合类型转交叉类型
 */
type Test = {a: string} | {b: number} | {c: boolean}

type UnionToIntersection<T> = T extends any ? T : never extends (x: infer R) => any ? R : never

type Test2 = UnionToIntersection<Test>

type WrapNaked<T> = T extends any ? { a: T } : never

type Foo = WrapNaked<number | string | boolean>

/**
 * 内部做了：
 *  string extends any ? { o: string } : never | 
 *  number extends any ? { o: number } : never |
 *  boolean extends any ? { o: boolean } : never
 */

let str: Foo = {
    a: 1,
}

