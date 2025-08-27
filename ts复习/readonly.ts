type TestOpts = {
    a: string
    b: number
    c: {
        d: boolean
    }
}
type DeepReadOnly<T> = {
    readonly [K in keyof T]: DeepReadOnly<T[K]>
}
type ReadOnlyOpts = DeepReadOnly<TestOpts>

let obj: ReadOnlyOpts = {
    a: "ssr",
    b: 333,
    c: {
        d: false
    }
}
