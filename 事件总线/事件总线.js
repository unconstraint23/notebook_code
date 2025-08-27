class CEventBus {
    constructor() {
        this.events = {}
    }
    on(eventName,eventCb,thisArg) {
        let handlers = this.events[eventName]
        if(!handlers) {
            handlers =  []
            this.events[eventName] = handlers
        }
        handlers.push({
            eventCb,
            thisArg
          })
    }
    emit(eventName,...payload) {
        const handlers = this.events[eventName]
        if(!handlers) return 
        handlers.forEach(handler => {
            handler.eventCb.apply(handler.thisArg, payload)
          })
    }
    off(eventName,eventCallback) {
        const handlers = this.events[eventName]
        if(!handlers) return
        const newHandlers = [...handlers]
        for (let i = 0; i < newHandlers.length; i++) {
            const handler = newHandlers[i];
            if(handler.eventCb === eventCallback) {
                const index = handlers.indexOf(handler)
                handlers.splice(index,1)
            }
            
        }
    }
}

const eventBus = new CEventBus()

// main.js
eventBus.on("abc", function() {
  console.log("监听abc1", this)
}, {name: "why"})

const handleCallback = function() {
  console.log("监听abc2", this)
}
eventBus.on("abc", handleCallback, {name: "why"})

// utils.js
eventBus.emit("abc", 123)

// 移除监听
eventBus.off("abc", handleCallback)
eventBus.emit("abc", 123)