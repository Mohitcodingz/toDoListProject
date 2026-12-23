import React, { useState } from 'react'
import { GiTireIronCross } from "react-icons/gi";

export default function TaskForm({ given, createNewTask }) {
    const turnOff = () => {
        given(false)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formvalues.title.trim() ) {
            alert("Task title is required");
            return;
        }

        createNewTask(formvalues);
        turnOff();
    }
    const [formvalues, Setformvalues] = useState({
        title: '',
        description: '',
        priority: '',
        status: '',
        dueDate: ''
    })

    // title,descrition , priority,status , dueDate
    return (
        <div className='absolute inset-0 rounded-xl z-50 flex items-center justify-center '>
            <div className='w-[40%] h-auto rounded-xl bg-white border border-gray-200 shadow-2xl overflow-hidden'>

                <form onSubmit={handleSubmit} className='w-full h-full px-10 py-6 flex flex-col'>
                    <div className='flex flex-row items-center justify-between mb-6 pb-3 border-b border-gray-100'>
                        <h1 className='text-[30px] font-bold text-gray-900'>Add New Task</h1>
                        <button type='button' className='cursor-pointer p-2 rounded-lg hover:bg-red-50 transition-colors' onClick={turnOff}>
                            <span><GiTireIronCross className='text-red-500 hover:text-red-600' /></span>
                        </button>
                    </div>
                    <label htmlFor="" className='text-sm font-medium text-gray-700 mb-1.5'>Task Title</label>
                    <input
                        required
                        type="text"
                        value={formvalues.title}
                        onChange={(e) => { Setformvalues((prev) => ({ ...prev, title: e.target.value })) }}
                        placeholder='Enter Title'
                        className='w-full px-3.5 py-2.5 mb-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg outline-none placeholder:text-gray-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all'
                    />

                    <label htmlFor="" className='text-sm font-medium text-gray-700 mb-1.5'>Description</label>
                    <input required
                        type="text"
                        placeholder='Enter desc 100 char limit'
                        maxLength={100}
                        value={formvalues.description}
                        onChange={(e) => {
                            Setformvalues((prev) => ({ ...prev, description: e.target.value }))
                        }}
                        className='w-full px-3.5 py-2.5 mb-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg outline-none placeholder:text-gray-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all'
                    />

                    <label htmlFor="" className='text-sm font-medium text-gray-700 mb-1.5'>Priority</label>
                    <select required
                        value={formvalues.priority}
                        onChange={(e) => { Setformvalues((prev) => ({ ...prev, priority: e.target.value })) }}
                        className='w-full px-3.5 py-2.5 mb-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg outline-none cursor-pointer focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all'
                    >
                        <option value="">Select Priority</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>

                    <label className='text-sm font-medium text-gray-700 mb-1.5'>Status</label>
                    <select
                        required
                        value={formvalues.status}
                        onChange={(e) => { Setformvalues((prev) => ({ ...prev, status: e.target.value })) }}
                        className='w-full px-3.5 py-2.5 mb-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg outline-none cursor-pointer focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all'
                    >
                        <option value="">Select Status</option>
                        <option value="inprogress">InProgress</option>
                        <option value="overDue">OverDue</option>
                        <option value="completed">completed</option>
                    </select>

                    <label htmlFor="" className='text-sm font-medium text-gray-700 mb-1.5'>Due Date</label>
                    <input
                        required
                        type="date"
                        placeholder='Enter Date'
                        className='w-full px-3.5 py-2.5 mb-6 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg outline-none cursor-pointer focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all'
                        value={formvalues.dueDate}
                        onChange={(e) => { Setformvalues((prev) => ({ ...prev, dueDate: e.target.value })) }}
                    />
                    <button
                        className='w-full mt-auto py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold rounded-lg shadow-sm cursor-pointer transition-all' type='submit' >Create Task</button>
                </form>
            </div>
        </div>
    )
} 0