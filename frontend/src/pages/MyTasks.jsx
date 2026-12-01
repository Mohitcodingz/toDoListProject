import React from 'react'
import RightSiderNavbar from '../components/RightSiderNavbar'
import AddButton from '../components/shared/AddButton'
import SearchBar from '../components/shared/SearchBar'
import TasksTable from '../components/mytasks/TasksTable'

export default function MyTasks() {
  return (
    <div>
      <RightSiderNavbar />
      <div className='flex justify-end mt-8'>
        <AddButton label="Add Task" />
      </div>
      <TasksTable/>
    </div>
  )
}
