import React from 'react'
import SearchBar from '../shared/SearchBar'
import { CgCalendarDates } from "react-icons/cg";
import { FiChevronDown } from "react-icons/fi";
import AddButton from '../shared/AddButton';

export default function TasksTable() {
    const Add = (newItem) => {
        SetTask((prev) => [newItem, ...prev])
    }
    return (
        <div>
            <div className='flex justify-end mt-8'>
                <AddButton label="Add Task" onClick={Add()} />
            </div>
            <div className="mt-5 flex flex-row gap-4 items-center justify-between w-full">

                {/* 1. SearchBar expands to fill remaining space */}
                <div className="flex-1">
                    <SearchBar propsWidth="150%" />
                </div>

                {/* 2. Dropdown Group */}
                <div className="flex flex-row gap-4 shrink-0">
                    {/* All Status */}
                    <div className="relative min-w-[135px] h-10 border rounded-[10px] border-gray-300 flex items-center bg-white">
                        <select
                            className="w-full h-full pl-3 pr-9 bg-transparent outline-none cursor-pointer text-sm font-medium appearance-none"
                            name="AllStatus"
                            id="AllStatus"
                        >
                            <option value="AllStatus">All Status</option>
                            <option value="ToDo">To Do</option>
                            <option value="InProgress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                        <FiChevronDown className="absolute right-3 text-gray-500 pointer-events-none" />
                    </div>

                    {/* All Priority */}
                    <div className="relative min-w-[135px] h-10 border rounded-[10px] border-gray-300 flex items-center bg-white">
                        <select
                            className="w-full h-full pl-3 pr-9 bg-transparent outline-none cursor-pointer text-sm font-medium appearance-none"
                            name="AllPriority"
                            id="AllPriority"
                        >
                            <option value="AllPriority">All Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <FiChevronDown className="absolute right-3 text-gray-500 pointer-events-none" />
                    </div>

                    {/* Due Date */}
                    <div className="relative min-w-[165px] h-10 border rounded-[10px] border-gray-300 flex items-center pl-3 bg-white">
                        <CgCalendarDates className="text-gray-600 text-lg shrink-0" />
                        <select
                            className="w-full h-full pl-2 pr-9 bg-transparent outline-none cursor-pointer text-sm font-medium appearance-none"
                            name="DueDate"
                            id="DueDate"
                        >
                            <option value="default">Due Date</option>
                            <option value="soonest">Soonest First</option>
                            <option value="latest">Latest First</option>
                        </select>
                        <FiChevronDown className="absolute right-3 text-gray-500 pointer-events-none" />
                    </div>

                </div>

            </div>

        </div>
    )
}