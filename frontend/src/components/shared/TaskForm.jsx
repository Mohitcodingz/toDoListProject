import React from 'react'

export default function TaskForm({ given }) {
    const turnOff = () => {
        given(false)
    }

    return (
        <div>
            <form action="">
                <input type="text" placeholder='Enter Title' />
                <input type="text" placeholder='Enter desc 100 char limit' maxLength={100} />
                <select name="" id="">
                    <option value="">Select Priority</option>
                    <option value="">High</option>
                    <option value="">Medium</option>
                    <option value="">Low</option>
                    <option value="">Select Priority</option>
                </select>
                <select name="" id="">
                    <option value="">InProgress</option>
                    <option value="">OverDue</option>
                    <option value="">completed</option>
                </select>
                <input type="date" placeholder='Enter Date' />
                <button onClick={turnOff}>
                    Submit
                </button>
            </form>
        </div>
    )
}
