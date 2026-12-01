import React from 'react'

import { IoSearch } from "react-icons/io5";

export default function SearchBar({propsWidth}) {
    const defaultWidth = "500px"
    return (
        <div className='border h-[40px] border-gray-300 flex flex-row   rounded-[10px] outline-none hover:outline-none ' style={{
            width: propsWidth !== undefined ? defaultWidth : propsWidth
        }}>
            <IoSearch className='w-[18px] h-full flex items-center justify-center mx-4' />
            <input type="text" placeholder='Search tasks...' className=' outline-none  w-full hover:outline-none ' />
        </div >
    )
}
