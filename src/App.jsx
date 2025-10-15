import { useEffect, useState } from 'react';
import ProgressBar from "./Components/ProgressBar";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import './Style.css';
export default function App() {
  const [tasks, setTasks] = useState([]);
  
  const updateTask = (updatedTask, index) => {
    const newtasks = [...tasks];
    newtasks[index] = updatedTask;
    setTasks(newtasks);
  };
  
  
  const addTask = (task) => {
    setTasks([...tasks, task]);
  }
  
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const deleteAllTasks = () => {
    setTasks([]);
  };
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="App">
      <header>
        <h1 className='app-title'>TaskDone</h1>
        <p className='tagline'>Your friendly and very useful task manager</p>
      </header>
      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressBar tasks={tasks}/>
      {tasks.length>0 && <button onClick={deleteAllTasks} className='clear-All-button'>Clear All Tasks</button>}
    </div>
  )
}
