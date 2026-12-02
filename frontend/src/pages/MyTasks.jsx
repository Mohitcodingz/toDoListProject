import React from 'react'
import RightSiderNavbar from '../components/RightSiderNavbar'
import AddButton from '../components/shared/AddButton'
import TasksTable from '../components/mytasks/TasksTable'
import TasksTableContent from '../components/mytasks/TasksTableContent'
import useLocalStorage from '../hooks/useLocalStorage'
import data from '../data/tasks.json'
export default function MyTasks() {
  const [task, SetTask] = useLocalStorage("taskflow_tasks", data.task)
  return (
    <div>
      <RightSiderNavbar />
      <div className='flex justify-end mt-8'>
        <AddButton label="Add Task" />
      </div>
      <TasksTable />
      <TasksTableContent task={task} setTasks={SetTask} />
    </div>
  )
}
