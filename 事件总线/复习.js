class EventBus {
    constructor() {
        this.events = {}
    }
    on(eventName, eventCb, thisArg) {
       let handlers = this.events[eventName]
       if(!handlers) {
        handlers = []
        this.events[eventName] = handlers
       }
       handlers.push({
        eventCb,
        thisArg
       })
    }
    emit(eventName, ...payload) {
       const handlers = this.events[eventName] 
       if(!handlers) {
        return 
       }
       handlers.forEach(handler => {
        handler.eventCb.apply(handler.thisArg,payload)
       })
    }
    off(eventName, eventCb) {
        const handlers = this.events[eventName]
        if(!handlers) return 
        const newHandlers = [...handlers]
        newHandlers.forEach((handler, index) => {
            if(handler.eventCb === eventCb) {
                handlers.splice(index, 1)
            }
        })
    }
}