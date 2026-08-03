
/* Basic implementation of EventEmitter from "node:events"*/

 class EventEmitter {
    constructor () {
        this.listeners = new Map()
    }

    registerCallback (eventName, callback) {
        const callbacks = this.listeners.get(eventName)
                
        if (!callbacks) {
            this.listeners.set(eventName, [callback])
        } else {
            callbacks.push(callback)
        }
    }

    emit (eventName, ...args) {
        const callbacks = this.listeners.get(eventName)

        if (!callbacks) {
            return
        }

        callbacks.forEach((callback, index) => callback(...args))
    }

    once (eventName, callback) {
        const onceWrapper = () => {
            callback()
            this.off(onceWrapper)
        }

        this.registerCallback(eventName, onceWrapper)
    }

    on (eventName, callback) {
        this.registerCallback(eventName, callback)
    };

    off (eventName, callbackToRemove) {
        const callbacks = this.listeners.get(eventName)
        this.listeners.set(eventName, callbacks.filter(callback => callback !== callbackToRemove ))
    };
}

export default EventEmitter
