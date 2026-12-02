import React, { useMemo } from 'react'
import CommonBoxLayout from '../shared/CommonBoxLayout'
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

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
                <BarChart data={charData}>
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, Math.max(...charData.map((d) => d.value)) + 2]} />
                    <Tooltip cursor={false} />
                    <Bar dataKey="value" />
                </BarChart>
            </ResponsiveContainer>
            {/* <p>high:{priorityCounts.high}</p>
            <p>medium:{priorityCounts.medium}</p>
            <p>low:{priorityCounts.low}</p> */}
        </div>
    )
    return (
        <div>
            <CommonBoxLayout Heading={format} customComponent={chartContent} />
        </div>
    )
}