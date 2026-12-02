import React from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

const priorityColors = {
    high: "bg-red-100 text-red-600",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-600",
}

const statusColors = {
    completed: "bg-green-100 text-green-600",
    inprogress: "bg-blue-100 text-blue-600",
    overdue: "bg-red-100 text-red-600",
}

export default function TasksTableContent({ task = [], setTasks }) {
    const gridLayout = "grid grid-cols-[44px_2.5fr_1fr_1.2fr_1.2fr_90px] items-center px-5 py-4";

    const isCompleted = task.length > 0 && task.every((item) =>
        item.status?.toLowerCase() === "completed"
    );

    const onToggleStatus = (id) => {
        setTasks?.((currentTasks) =>
            currentTasks.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        status: item.status?.toLowerCase() === "completed"
                            ? "inprogress"
                            : "completed",
                    }
                    : item
            )
        )
    }

    const onDelete = (id) => {
        setTasks?.((currentTasks) =>
            currentTasks.filter((item) => item.id !== id)
        )
    }

    const onToggleAll = () => {
        setTasks?.((currentTasks) =>
            currentTasks.map((item) => ({
                ...item,
                status: isCompleted ? "inprogress" : "completed",
            }))
        )
    }

    return (
        
        <div>
            {/* table Label Head */}
            <div className='border border-gray-200 rounded-[5px] py-5 px-5 w-full h-auto mt-8 flex flex-row items-center justify-between'>
                <div className='font-bold flex flex-row gap-8'>
                    <input
                        className='w-[25px] h-[25px]'
                        type="checkbox"
                        checked={isCompleted}
                        onChange={onToggleAll}
                    />
                    <h1 className='ml-[-10px]'>Task</h1>
                </div>
                <div className='font-bold flex flex-row items-center justify-center gap-50'>
                    <h1>Priority</h1>
                    <h1>Status</h1>
                    <h1>Due Date</h1>
                    <h1>Actions</h1>
                </div>
            </div>
            <div>
                {/* {
                tasks.map((item) => {
                    const isCompleted = item.status?.toLowerCase() === "completed";
                })
            } */}
            {task.map((item) => {
          const isCompleted = item.status?.toLowerCase() === "completed";
          const priorityStyle = priorityColors[item.priority?.toLowerCase()] || "bg-gray-100 text-gray-600";
          const statusStyle = statusColors[item.status?.toLowerCase()] || "bg-gray-100 text-gray-600";

          return (
            <div
              key={item.id}
              className={`${gridLayout} border-b border-gray-100 hover:bg-gray-50/60 transition-colors text-sm`}>
              <div>
                <input
                  type="checkbox" 
                  checked={isCompleted}
                  onChange={() => onToggleStatus?.(item.id)}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="font-medium text-gray-900 pr-4">
                {item.title}
              </div>

              <div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${priorityStyle}`}>
                  {item.priority}
                </span>
              </div>

              <div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusStyle}`}>
                  {item.status}
                </span>
              </div>

              <div className={isCompleted ? "line-through text-gray-400" : "text-gray-700"}>
                {item.dueDate}
              </div>

              <div className="flex items-center gap-3">
                <button className="text-gray-600 hover:text-indigo-600 cursor-pointer">
                  <FiEdit2 size={16} />
                </button>
                <button
                  onClick={() => onDelete?.(item.id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
            </div>
        </div>
    )
}
