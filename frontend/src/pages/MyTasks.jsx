import React, { useState } from 'react'
import RightSiderNavbar from '../components/RightSiderNavbar'
// import AddButton from '../components/shared/AddButton'
import TasksTable from '../components/mytasks/TasksTable'
import TasksTableContent from '../components/mytasks/TasksTableContent'
import useLocalStorage from '../hooks/useLocalStorage'
import data from '../data/tasks.json'
import TaskForm from '../components/shared/TaskForm'

export default function MyTasks() {

  const [switchBtn, SetSwitchBtn] = useState(false);

  const [task, SetTask] = useLocalStorage("taskflow_tasks", data.task);

  const handleOpenForm = () => {
    SetSwitchBtn(true);
  }

  const createNewTask = (newTask) => {
    const newTaskWithId = {
      ...newTask,
      id: Date.now(),
    }
    SetTask((prev) => [...prev, newTaskWithId])
  }

  const DeleteTask = (taskId) => {
    SetTask((prev) => {
      return prev.filter((e) => {
        return e.id !== taskId
      })
    })
  }

  return (
    <div>
      <RightSiderNavbar />
      <main className='relative'>
        <TasksTable task={task} SetTasks={SetTask} onAddTaskClient={handleOpenForm} />
        <TasksTableContent task={task} SetTasks={SetTask} DeleteFx={DeleteTask} />
        {switchBtn === true && <TaskForm given={SetSwitchBtn} createNewTask={createNewTask} />}
      </main>
    </div>
  )
}