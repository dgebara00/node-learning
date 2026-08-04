import { EventEmitter, errorMonitor } from "node:events";

const emitter = new EventEmitter({ captureRejections: false })

emitter.on(errorMonitor, (error) => console.log('Caught error: ', error))

emitter.on('request', async function(args) {
    throw new Error('test')
})

emitter.emit('request')