import React from 'react'
import { GiTireIronCross } from "react-icons/gi";

export default function TaskForm({ given }) {
    const turnOff = () => {
        given(false)
    }
    return (
        <div className='absolute inset-0 rounded-xl z-50 flex items-center justify-center '>
            <div className='w-[40%] h-[80%] rounded-xl bg-white border shadow-xl'>

                <form action="" className='w-full h-full px-10 py-5 flex flex-col '>
                    <div className='flex flex-row justify-between mb-10'>
                        <h1 className='text-[30px]'>Add New Task</h1>
                        <button className='cursor-pointer'>
                            <span><GiTireIronCross className='text-red-500' /></span>
                        </button>
                    </div>
                    <label htmlFor="">Task Title</label>
                    <input type="text" placeholder='Enter Title' />
                    <label htmlFor="">Description</label>
                    <input type="text" placeholder='Enter desc 100 char limit' maxLength={100} />
                    <label htmlFor="">Priority</label>
                    <select name="" id="">
                        <option value="">Select Priority</option>
                        <option value="">High</option>
                        <option value="">Medium</option>
                        <option value="">Low</option>
                        <option value="">Select Priority</option>
                    </select>
                    <label htmlFor="">Status</label>
                    <select name="" id="">
                        <option value="">InProgress</option>
                        <option value="">OverDue</option>
                        <option value="">completed</option>
                    </select>
                    <label htmlFor="">Due Date</label>
                    <input type="date" placeholder='Enter Date' />
                    <button onClick={turnOff}>
                        Create Task
                    </button>
                </form>
            </div>
        </div>
    )
}