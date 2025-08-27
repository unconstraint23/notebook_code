class Observer {
    constructor(data) {

    }
    walk(data) {
        // 1. 判断数据是否是对象，如果不是对象返回
        // 2. 如果是对象，遍历对象的所有属性，设置为 getter/setter

        if (!data || typeof data !== "object") {
            return;
        }
        Object.keys(data).forEach(key => {
            this.defineReactive(data, key, data[key])
        })
    }
    defineReactive(obj, key, val) {
        const that = this;
        // 如果 val 是对象，继续设置它下面的成员为响应式数据
        this.walk(val)
        Object.defineProperty(data, key, {
            configurable: true,
            enumerable: true,
            get() {
                return val;
            }
            set(newVal) {
                if (newVal == val) {
                    return;
                }
                val = newVal
                // 如果 newValue 是对象，设置 newValue 的成员为响应式
                that.walk(newValue)

            }
        })
    }
}