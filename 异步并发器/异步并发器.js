const scheduler = new Scheduler();
const addTask = (time, order) => {
  scheduler.add(() => timeout(time).then(() => console.log(order)));
};

addTask(1000, "1");
addTask(500, "2");
addTask(300, "3");
addTask(400, "4");
// output：2 3 1 4
// 一开始，1，2两个任务进入队列。
// 500ms 时，2完成，输出2，任务3入队。
// 800ms 时，3完成，输出3，任务4入队。
// 1000ms 时，1完成，输出1。


// 1、要实现单位时间内只能同时执行若干个任务
// 2、如果有多余的任务则加入任务队列进行等待

class Scheduler {
    constructor() {
        this.waitTasks = []
        this.executeTasks = []
        this.maxTaskNum = 2
    }
    add(tasker) {
        if(this.executeTasks.length < this.maxTaskNum) {
            this.run(tasker)
        } else {
            this.waitTasks.push(tasker)
        }
    }
    run(tasker) {
        let len = this.executeTasks.push(tasker)
        let index = len - 1
        tasker().then(() => {
            this.executeTasks.splice(index, 1)
            if(this.waitTasks.length) {
                this.run(this.waitTasks.shift())
            }
        })
    }
}