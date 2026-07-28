const AllTask = () => {
    return (
        <div className="bg-slate-900 p-7 max-h-80 overflow-y-scroll scrollbar-thumb-sky-400 scrollbar-thin scrollbar-track-sky-100 mt-7 rounded-lg">
            <h2 className="text-3xl text-center font-bold text-white">
                All Tasks
            </h2>
            <div className="mt-6 space-y-3">
                <div className="bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-400 border-slate-700 border">
                    <div>
                        <p className="font-semibold text-white">
                            Task: Make a UI Design
                        </p>
                        <h3 className="text-sm text-slate-400 mt-1">Subham</h3>
                    </div>
                    <div className="bg-yellow-500/20 text-yellow-400 px-4 text-center py-1 text-sm font-medium rounded-md">
                        Pending
                    </div>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-400 border-slate-700 border">
                    <div>
                        <p className="font-semibold text-white">
                            Task: Make a UI Design
                        </p>
                        <h3 className="text-sm text-slate-400 mt-1">Subham</h3>
                    </div>
                    <div className="bg-green-500/20 text-green-400 px-4 text-center py-1 text-sm font-medium rounded-md">
                        Completed
                    </div>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-400 border-slate-700 border">
                    <div>
                        <p className="font-semibold text-white">
                            Task: Make a UI Design
                        </p>
                        <h3 className="text-sm text-slate-400 mt-1">Subham</h3>
                    </div>
                    <div className="bg-red-500/20 text-red-400 px-4 text-center py-1 text-sm font-medium rounded-md">
                        Failed
                    </div>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-400 border-slate-700 border">
                    <div>
                        <p className="font-semibold text-white">
                            Task: Make a UI Design
                        </p>
                        <h3 className="text-sm text-slate-400 mt-1">Subham</h3>
                    </div>
                    <div className="bg-blue-500/20 text-blue-400 px-4 text-center py-1 text-sm font-medium rounded-md">
                        Accepted
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllTask;
