import CommonBoxLayout from "../shared/CommonBoxLayout";
import { FaArrowRightLong } from "react-icons/fa6";
const statusLabels = {
    completed: 'Completed',
    inprogress: 'In Progress',
    overDue: 'Overdue'
}

export default function RecentTask({ task = [] }) {
    const taskContent = (
        <div className='h-full overflow-y-auto px-4 pb-3'>
            {task.length > 0 ? (
                <ul className='divide-y divide-gray-100'>
                    {task.map((item) => (
                        <li key={item.id} className='flex items-center justify-between gap-4 py-3'>
                            <div className='min-w-0'>
                                <p className='truncate font-medium text-gray-800'>{item.title}</p>
                                {item.dueDate && (
                                    <p className='mt-1 text-sm text-gray-500'>Due {item.dueDate}</p>
                                )}  
                            </div>
                            <span className='shrink-0 rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600'>
                                {statusLabels[item.status] ?? item.status}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='py-3 text-sm text-gray-500'>No tasks yet.</p>
            )}
        </div>
    )

    return (
        <div className='w-full h-80'>
            <CommonBoxLayout
                Heading="Recent Tasks"
                Link="View All"
                linkTo="/MyTasks"
                width="100%"
                height="100%"
                customComponent={taskContent}
            symbol={<FaArrowRightLong />}
            />
        </div>
    )
}
