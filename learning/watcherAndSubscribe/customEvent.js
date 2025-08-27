// 无参模拟
class CustomEvent {
    constructor() {
        this.subs = {}
    }
    $on(eventType,handler) {
        this.subs[eventType] = this.subs[eventType] || []
        this.subs[eventType].push(handler)
    }
    $emit(eventType) {
        if(Array.isArray(this.subs[eventType])) {
            this.subs[eventType].forEach(handler => {
                handler()
            })
        }
    }
}
let bus = new CustomEvent()
// 注册事件
bus.$on('click', function () {
console.log('click')
})
bus.$on('click', function () {
console.log('click1')
})
// 触发事件
bus.$emit('click')
