import React from 'react'
import CommonBox from '../shared/commonBox'

export default function TaskByPriority() {
    const format = "Task By Priority";
    const chartContent = (
        <div className="w-full h-full">
            
        </div>
    )
    return (    
        <div>
            <CommonBox Heading={format} customComponent={chartContent} />
        </div>
    )
}