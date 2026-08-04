import { EventEmitter } from "node:events"

class DownloadManager extends EventEmitter {
    startDownload(fileId) {
        this.emit('start', fileId)

        const hasInvalidId = fileId.startsWith('bad_')

        setTimeout(() => this.emit('progress', { fileId, percent: 50 }), 1000)
        setTimeout(() => {
            if (hasInvalidId) {
                this.emit('error', new Error(`Failed to download ${fileId}`))
                return
            }

            this.emit('done', fileId)
        }, 2000)
    }
}

const downloadManager = new DownloadManager()

downloadManager.on('start', (fileId) => console.log(`Starting: <${fileId}>`))
downloadManager.on('progress', (data) => console.log(`Progress: <${data.fileId}> @ <${data.percent}>`))
downloadManager.once('done', (fileId) => console.log(`Done: <${fileId}>`))
downloadManager.on('error', (error) => console.log('Error: ', error))

downloadManager.startDownload('done_1234')


