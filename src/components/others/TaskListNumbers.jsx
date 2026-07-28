const TaskListNumbers = ({ data }) => {
    const taskNumbers = data?.tasks?.reduce(
        (acc, task) => {
            if (task.accepted) {
                acc.accepted++;
            }
            if (task.completed) {
                acc.completed++;
            }
            if (task.failed) {
                acc.failed++;
            }
            if (task.pending) {
                acc.pending++;
            }
            return acc;
        },
        {
            accepted: 0,
            completed: 0,
            failed: 0,
            pending: 0,
        },
    );
    return (
        <div className="pt-8 grid grid-cols-4 gap-5">
            <div className=" border-2 bg-slate-900  border-slate-800  rounded-xl p-4">
                <h4 className="text-5xl font-bold tracking-wide text-blue-400">
                    {taskNumbers?.pending || 0}
                    <span className="block text-slate-400  text-lg font-semibold mt-2">
                        Pending Task
                    </span>
                </h4>
            </div>
            <div className=" border-slate-800 bg-slate-900 border-2 rounded-xl p-4">
                <h4 className="text-5xl font-bold tracking-wide text-green-500">
                    {taskNumbers?.completed || 0}
                    <span className="block  text-lg font-semibold mt-2 text-slate-400">
                        Completed Task
                    </span>
                </h4>
            </div>
            <div className=" bg-slate-900 border-slate-800 border-2  rounded-xl p-4">
                <h4 className="text-yellow-600 text-5xl font-bold tracking-wide">
                    {taskNumbers?.accepted || 0}
                    <span className="block  text-lg font-semibold mt-2 text-slate-400">
                        Accepted Task
                    </span>
                </h4>
            </div>
            <div className=" bg-slate-900 border-slate-800  border-2  rounded-xl p-4">
                <h4 className="text-5xl font-bold tracking-wide text-red-600">
                    {taskNumbers?.failed || 0}
                    <span className="block  text-lg font-semibold mt-2 text-slate-400">
                        Failed Task
                    </span>
                </h4>
            </div>
        </div>
    );
};

export default TaskListNumbers;
