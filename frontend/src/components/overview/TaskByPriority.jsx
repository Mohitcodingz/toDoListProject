import React, { useMemo } from 'react'
import CommonBox from '../shared/commonBox'

export default function TaskByPriority({ task = [] }) {
    useMemo(() => {
        // const prioFiltred = task.priority.toLowerCase();
        const high = task.filter((e) => {
            e.priority.toLowerCase() ==="high"
        }).length
        const medium = task.filter((e) => {
            e.priority.toLowerCase() ==="medium"
        }).length
        const low = task.filter((e) => {
            e.priority.toLowerCase() ==="low"
        }).length
    }, [task])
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