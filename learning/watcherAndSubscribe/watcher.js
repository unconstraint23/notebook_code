// 发布者
class Dep {
    constructor() {
        this.subs = [];
    }
    // 添加观察者
    addSub(sub) {
        if(sub && sub.update) {
            this.subs.push(sub);
        }
    }
    notify() {
        this.subs.forEach(handler => {
            // console.log(handler);
            handler.update()
        })
    }
}
class Watcher {
    update() {
        console.log("21+update");
    }
}
let dep = new Dep()
let watcher = new Watcher()
dep.addSub(watcher)
dep.notify()
