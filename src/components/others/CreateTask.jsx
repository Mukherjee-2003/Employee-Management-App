import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const CreateTask = () => {
    const { userData, createTask } = useContext(AuthContext);
    const employees = userData?.employees || [];

    const [newTask, setNewTask] = useState({
        taskTitle: "",
        date: "",
        category: "",
        taskDesc: "",
    });

    const [employeeId, setEmployeeId] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setNewTask({ ...newTask, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !newTask.taskTitle ||
            !newTask.date ||
            !newTask.category ||
            !newTask.taskDesc ||
            !employeeId
        ) {
            alert("Please fill all fields");
            return;
        }

        createTask(employeeId, newTask);

        setNewTask({
            taskTitle: "",
            date: "",
            category: "",
            taskDesc: "",
        });

        setEmployeeId("");
    };
    return (
        <div className="text-white mt-10 bg-slate-900 p-8 rounded-lg w-full max-w-5xl  mx-auto border-2 border-slate-800">
            <h2 className="text-center text-3xl tracking-tight font-bold">
                Create Task
            </h2>
            <p className="mt-2 text-slate-400 text-center">
                Fill in the details below to assign a new task.
            </p>
            <form
                action=""
                className="grid grid-cols-2 gap-10"
                onSubmit={handleSubmit}
            >
                <div className="">
                    <label htmlFor="tasktitle" className="block mt-6">
                        <span className="text-sm font-medium tracking-wide text-slate-400">
                            {" "}
                            Task Title
                        </span>
                        <input
                            type="text"
                            placeholder="Make a UI Design"
                            name="taskTitle"
                            value={newTask.taskTitle}
                            onChange={handleChange}
                            id="tasktitle"
                            className="block w-full bg-slate-800 p-3 rounded-lg mt-2 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700"
                        />
                    </label>

                    <label htmlFor="date" className="block mt-6">
                        <span className="text-sm font-medium tracking-wide text-slate-400">
                            Date:
                        </span>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={newTask.date}
                            onChange={handleChange}
                            className="block text-slate-300 w-full bg-slate-800 p-3 rounded-lg mt-2 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700 cursor-pointer"
                        />
                    </label>

                    <label htmlFor="assignTo" className="block mt-6">
                        <span className="text-sm font-medium tracking-wide text-slate-400">
                            Assign To
                        </span>
                        <select
                            name="assignTo"
                            id="assignTo"
                            onChange={(e) =>
                                setEmployeeId(Number(e.target.value))
                            }
                            value={employeeId}
                            className="block w-full bg-slate-800 p-3 rounded-lg mt-2 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700"
                        >
                            <option value="">Select an employee </option>
                            {employees.map((e) => (
                                <option key={e.id} value={e.id}>
                                    {e.name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label htmlFor="category" className="block mt-6">
                        <span className="text-sm font-medium tracking-wide text-slate-400">
                            {" "}
                            Category
                        </span>
                        <input
                            type="text"
                            name="category"
                            value={newTask.category}
                            onChange={handleChange}
                            id="category"
                            placeholder="Design, Development, etc."
                            className="block w-full bg-slate-800 p-3 rounded-lg mt-2 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700"
                        />
                    </label>
                </div>

                <div>
                    <label htmlFor="description" className="block mt-6">
                        <span className="text-sm font-medium tracking-wide text-slate-400">
                            Task Description:
                        </span>
                        <textarea
                            name="taskDesc"
                            onChange={handleChange}
                            value={newTask.taskDesc}
                            id="description"
                            placeholder="Description..."
                            rows="10"
                            className="block w-full bg-slate-800 p-3 rounded-lg mt-2 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700 resize-none"
                        ></textarea>
                    </label>

                    <button
                        type="submit"
                        className="p-3 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold rounded-lg mt-12 block w-full cursor-pointer"
                    >
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTask;
