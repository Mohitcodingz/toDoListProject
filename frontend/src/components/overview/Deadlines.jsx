// import CommonBox from "../shared/CommonBox"
import CommonBoxLayout from "../shared/CommonBoxLayout"
const maxDaysAhead = 3
const millisecondsPerDay = 24 * 60 * 60 * 1000

function parseDueDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return null
    }

    const [year, month, day] = value.split('-').map(Number)
    const date = new Date(year, month - 1, day)

    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        return null
    }
    return date
}

function getDaysFromToday(date, today) {
    const dateInDays = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    const todayInDays = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
    return Math.round((dateInDays - todayInDays) / millisecondsPerDay)
}

function formatDeadline(date, daysFromToday) {
    if (daysFromToday === 0) return 'Today'
    if (daysFromToday === 1) return 'Tomorrow'

    return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric'
    })
}

export default function Deadlines({ task = [] }) {
    const today = new Date()
    const deadlines = task
        .filter((item) => {
            const status = item.status?.toLowerCase()
            return status !== 'completed' && status !== 'done'
        })
        .map((item) => ({ ...item, deadline: parseDueDate(item.dueDate) }))
        .filter((item) => {
            if (!item.deadline) return false
            const daysFromToday = getDaysFromToday(item.deadline, today)
            return daysFromToday >= 0 && daysFromToday <= maxDaysAhead
        })
        .sort((a, b) => a.deadline - b.deadline)

    const deadlineContent = (
        <div className='h-full overflow-y-auto px-4 pb-3'>
            {deadlines.length > 0 ? (
                <ul className='divide-y divide-gray-100'>
                    {deadlines.map((item) => (
                        <li key={item.id} className='flex items-center justify-between gap-4 py-3'>
                            <p className='min-w-0 truncate font-medium text-gray-800'>{item.title}</p>
                            <span className='shrink-0 rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700'>
                                {formatDeadline(item.deadline, getDaysFromToday(item.deadline, today))}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='py-3 text-sm text-gray-500'>No deadlines in the next {maxDaysAhead} days.</p>
            )}
        </div>
    )

    return (
        <div className='w-full h-80'>
            <CommonBoxLayout
                Heading='Upcoming Deadlines'
                Link='View All'
                linkTo='/MyTasks'
                customComponent={deadlineContent}
                width='100%'
                height='100%'
            />
        </div>
    )
}
