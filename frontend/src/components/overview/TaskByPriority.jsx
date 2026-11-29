import React, { useMemo } from 'react'
import CommonBox from '../shared/commonBox'
import { PieChart, Pie, ResponsiveContainer } from 'recharts'

export default function TaskByPriority({ task = [] }) {
    const priorityCounts = useMemo(() => {
        // const prioFiltred = task.priority.toLowerCase();
        const high = task.filter((e) => {
            return e.priority.toLowerCase() === "high"
        }).length
        const medium = task.filter((e) => {
            return e.priority.toLowerCase() === "medium"
        }).length
        const low = task.filter((e) => {
            return e.priority.toLowerCase() === "low"
        }).length;
        return { high, medium, low }
    }, [task])
    const charData = [{ name: "high", value: priorityCounts.high, fill: "#FF6B6B" },
    { name: "medium", value: priorityCounts.medium, fill: "#FFD93D" },
    { name: "low", value: priorityCounts.low, fill: "#4ECDC4" }]
    const format = "Task By Priority";
    const chartContent = (
        <div className="w-full h-full">
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie data={charData} dataKey="value" nameKey="name" outerRadius={80} fill="fill" />
                </PieChart>
            </ResponsiveContainer>
            {/* <p>high:{priorityCounts.high}</p>
            <p>medium:{priorityCounts.medium}</p>
            <p>low:{priorityCounts.low}</p> */}
        </div>
    )
    return (
        <div>
            <CommonBox Heading={format} customComponent={chartContent} />
        </div>
    )
}