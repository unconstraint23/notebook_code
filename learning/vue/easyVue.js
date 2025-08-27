class Vue {
    constructor(options) {
        // 1. 保存选项的数据
        this.$options = options || {}
        this.$data = options.data || {}
        const el = options.el
        this.$el = typeof options.el === 'string' ? document.querySelector(el)
            : el
        this._proxyData(this.$data)
    }
    // 2. 负责把 data 注入到 Vue 实例
    _proxyData(data) {
        Object.keys(data).forEach(key => {
            Object.defineProperty(this, key, {
                get () {
                return data[key]
                },
                set (newValue) {
                if (data[key] === newValue) {
                return
                }
                data[key] = newValue
                }
                })
        })
    }
}