
const _worker =require('./worker')
const THREAD_COUNT = 10




 function splitThread(data) {
    return new Promise((resolve, reject) => {
       let threadSet = [];
    let chunkSize = Math.ceil(data.length / THREAD_COUNT);
    let finishCount = 0;
    for (let i = 0; i < THREAD_COUNT; i++) {
        const worker = new Worker(_worker)
        let start = i * chunkSize;
        let end = (i == THREAD_COUNT - 1) ? data.length : (i + 1) * chunkSize;
        worker.postMessage({method: 'echo', args: {
            data,
            start,
            end
        }});
       worker.onmessage =  (event) => {
            let { data } = event
            threadSet[i] = data
            worker.terminate()
            if(finishCount === THREAD_COUNT) {
                resolve(threadSet.flat())
                return
            } 
            finishCount++
       }
    }
    
    })
    
}

splitThread(new Array(1000).fill(Math.random() * THREAD_COUNT))