import { useState } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import { BsCheckCircle } from "react-icons/bs";
import { FcCancel } from "react-icons/fc";

export default function TasksTableContent({ task = [], SetTasks, DeleteFx }) {

  // pagination starts here
  const [currentpage, SetCurrentPage] = useState(1)
  const pageLimit = 5;
  const startIndex = (currentpage - 1) * pageLimit;
  const EndIndex = pageLimit + startIndex;
  const TaskPageWise = task.slice(startIndex, EndIndex);
  const totalPage = Math.ceil(task.length / pageLimit);

  // pagination ends here

  // edit tasks starts here
  const [editid, Seteditid] = useState(null);
  const [edittask, Setedittask] = useState({});
  // edit tasks ends here

  // select task usestate
  const [selectedTasks, SetselectedTasks] = useState([]);

  const totalPageArray = Array.from({ length: totalPage }, (_, index) =>
    index + 1
  )

  const goback = () => {
    SetCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const goNext = () => {
    SetCurrentPage((next) => Math.min(next + 1, totalPage))
  }

  // Functions for editing
  const handleSave = (id) => {
    SetTasks((prev) =>
      prev.map((item) =>
        item.id === id ? edittask : item
      )
    )
    Seteditid(null);
    Setedittask({});
  }

  const hanldeDelete = (id) => {
    DeleteFx(id);
  }

  const handleEdit = (id) => {
    Seteditid(id);
    const selectedTask = task.find((e) => e.id === id);
    Setedittask(selectedTask);
  }

  const cancelEdit = () => {
    Seteditid(null);
    Setedittask({});
  }

  // function of checkbox to mark as completed.

  // const checkboxComp = (id, isChecked) => {
  //   SetTasks((prev) =>
  //     prev.map((f) => {
  //       if (f.id !== id) return f;

  //       if (isChecked) {
  //         return {
  //           ...f,
  //           previousStatus: f.status || "inprogress",
  //           status: "completed"
  //         };
  //       }

  //       return {
  //         ...f,
  //         status: f.previousStatus || "inprogress",
  //         previousStatus: null
  //       };
  //     })
  //   );
  // };

  const handleCheckbox = (id, isChecked) => {
    SetselectedTasks((prev) => {
      if (isChecked) {
        return prev.includes(id) ? prev : [...prev, id];
      }

      return prev.filter((taskId) => taskId !== id);
    });
  };
  const handleDone = () => {
    SetTasks((prev) =>
      prev.map((item) =>
        selectedTasks.includes(item.id)
          ? { ...item, status: "completed" }
          : item
      )
    );

    SetselectedTasks([]);
  };
  return (
    <div className="w-full mt-5">
      {/* Table Header */}
      <div className="grid grid-cols-[44px_minmax(0,2fr)_1.2fr_1.2fr_1.2fr_90px] items-center border border-gray-200 rounded-[5px] px-[22px] py-5 font-bold">
        <input
          className="w-6 h-6"
          type="checkbox"
        />
        <h1>Task</h1>
        <h1>Priority</h1>
        <h1>Status</h1>
        <h1>Due Date</h1>
        <h1 className="text-center">Actions</h1>
      </div>

      {/* Task Rows */}
      <div>
        {TaskPageWise.map((item) => {
          return (
            <div
              key={item.id}
              className="grid grid-cols-[44px_minmax(0,2fr)_1.2fr_1.2fr_1.2fr_90px] items-center px-[22px] py-5 border-b border-gray-100"
            >
              {/* <input
                type="checkbox"
                className="w-6 h-6"
                checked={item.status === "completed"}
                onChange={(e) => { checkboxComp(item.id, e.target.checked) }}
              /> */}
              <input
                type="checkbox"
                className="w-6 h-6"
                checked={selectedTasks.includes(item.id)}
                onChange={(e) => handleCheckbox(item.id, e.target.checked)}
              />
              {/* Task Title */}
              <div className="min-w-0">
                {editid === item.id ? (
                  <input
                    className=" border border-gray-300 rounded w-[80%]"
                    value={edittask.title}
                    onChange={(e) => {
                      Setedittask((prev) => ({
                        ...prev,
                        title: e.target.value
                      }))
                    }}
                  />
                ) : (
                  <span className="block truncate">
                    {item.title}
                  </span>
                )}
              </div>

              {/* Priority */}
              <div>
                {
                  editid === item.id ? (<select
                    value={edittask.priority}
                    onChange={(e) => {
                      Setedittask((prev) => ({
                        ...prev,
                        priority: e.target.value
                      }))
                    }}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>) :
                    <span>
                      {item.priority}
                    </span>
                }
              </div>

              {/* Status */}
              <div>
                {
                  editid === item.id ? (<select
                    value={edittask.status}
                    onChange={(e) => {
                      Setedittask((prev) => ({
                        ...prev,
                        status: e.target.value
                      }))
                    }}
                  >
                    <option value="inprogress">Inprogress</option>
                    <option value="overdue">Over Due</option>
                    <option value="completed">Completed</option>
                  </select>) :
                    item.status
                }
              </div>

              {/* Due Date */}
              <div>{
                editid === item.id ? (<input type="date" value={edittask.dueDate} onChange={(e) => {
                  Setedittask((prev) => ({
                    ...prev, dueDate: e.target.value

                  }))
                }} />) :
                  (item.dueDate)
              }</div>

              {/* Actions */}
              <div className="flex items-center justify-center gap-3">
                <button
                  className="text-blue-700 cursor-pointer"
                  onClick={() =>
                    editid === item.id
                      ? handleSave(item.id)
                      : handleEdit(item.id)
                  }
                >
                  {editid === item.id
                    ? <BsCheckCircle size={16} />
                    : <FiEdit2 size={16} />
                  }
                </button>

                <button
                  className="text-red-800 cursor-pointer"
                  onClick={() =>
                    editid === item.id
                      ? cancelEdit()
                      : hanldeDelete(item.id)
                  }
                >
                  {editid === item.id
                    ? <FcCancel />
                    : <FiTrash2 size={16} />
                  }
                </button>
              </div>
            </div>
          )
        })}
      </div>
      {/* Bulk Action Button */}

      {/* Pagination */}
      <div className="flex flex-row justify-between items-center mt-8 px-5">
        <p>
          Showing {TaskPageWise.length === 0 ? 0 : startIndex + 1}-
          {Math.min(EndIndex, task.length)} of {task.length} Tasks
        </p>

        <div className="flex flex-row gap-5 items-center justify-center">
          <FaArrowLeft
            className="btnEffect cursor-pointer p-2"
            onClick={goback}
          />

          {totalPageArray.map((page) => {
            return (
              <div
                key={page}
                className="btnEffect flex items-center justify-center"
              >
                <button
                  className="flex items-center justify-center p-4 cursor-pointer"
                  onClick={() => SetCurrentPage(page)}
                >
                  {page}
                </button>
              </div>
            )
          })}

          <FaArrowRight
            className="btnEffect cursor-pointer p-2"
            onClick={goNext}
          />
        </div>
      </div>
      <div className="flex justify-end items-center mb-4 mt-10">
        {selectedTasks.length > 0 && (
          <button
            onClick={handleDone}
            className="flex items-center gap-2 px-5 py-2.5 
      bg-green-600 hover:bg-green-700 text-white 
      font-semibold rounded-lg shadow-sm transition-all 
      duration-200 active:scale-95 cursor-pointer"
          >
            <BsCheckCircle size={18} />
            Mark as Done ({selectedTasks.length})
          </button>
        )}
      </div>
    </div>
  )
}