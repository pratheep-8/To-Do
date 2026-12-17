import { LightningElement,track } from 'lwc';

export default class ToDoDemo extends LightningElement {
    // 1. create a array that holds all the TODO tasks
    @track todoTasks=[];
    //2. create a variable that holds the current task
    newTask;
    //3. create the todoTasks array as an object beacuse we can keep track of the tasks.
    handleTaskChange(event){
        this.newTask = event.target.value;
        //console.log(this.newTask); 

    }
    handleAddTask(event){
        let taskId;
        taskId = this.todoTasks.length;
        taskId++;
        
        console.log(taskId);
        let TaskObj ={
            TaskId : taskId,
            TaskName : this.newTask
        }
        console.log(JSON.stringify(TaskObj));
        this.todoTasks = [...this.todoTasks,TaskObj];
        console.log(JSON.stringify(this.todoTasks));
        this.newTask = '';
    }
    get todoTasksAvailable(){
        return this.todoTasks.length > 0;
    }
    handleRemoveTask(event){
        let iconId = event.target.name;
        console.log(iconId);

        this.todoTasks = this.todoTasks.filter(task => task.TaskId != iconId);
    }
}