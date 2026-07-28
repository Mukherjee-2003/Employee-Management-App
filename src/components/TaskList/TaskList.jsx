const TaskList = ({ data }) => {
    if (data?.tasks?.length > 0) {
        return (
            <div className="pt-15 flex justify-start scrollbar-thumb-sky-700 scrollbar-track-sky-100  items-center overflow-x-scroll gap-4 scrollbar-thin pb-3">
                {data.tasks?.map((task) => (
                    <div
                        key={task.taskId}
                        className="text-white shrink-0 bg-slate-900 border-slate-800 border-2 p-4 rounded-xl w-100"
                    >
                        <div className="flex justify-between">
                            <div className="bg-red-700 px-3 py-1 font-medium rounded-lg">
                                High
                            </div>
                            <p className="text-slate-400 text-sm">
                                {task.date}
                            </p>
                        </div>
                        <h4 className="text-3xl mt-7">{task.taskTitle}</h4>
                        <p className="mt-5 text-slate-300">{task.taskDesc}</p>
                    </div>
                ))}
            </div>
        );
    } else {
        return (
            <div className="mt-10 text-white text-2xl">No tasks to show</div>
        );
    }
};

export default TaskList;
