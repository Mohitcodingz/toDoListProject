import React from 'react'
import { IoMdAdd } from "react-icons/io";

export default function AddButton({ label, bgcolor }) {
    const bgColorDefault = "#5247F3"
    return (
        <div>
            <button className='cursor-pointer flex items-center justify-center flex-rows gap-2 w-[150px] h-[50px] rounded-[10px] p-5' style={{ backgroundColor: bgcolor !== undefined ? bgcolor : bgColorDefault }}>
                <IoMdAdd className='text-white text-[18px]' />
                <h3 className='text-white text-[18px]'>{label}</h3>
            </button>
        </div>
    )
}