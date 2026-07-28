import Header from "../others/Header";
import TaskListNumbers from "../others/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ data }) => {
    console.log("Data: ",data);

    return (
        <div className="bg-slate-950 h-screen w-screen">
            <div className=" max-w-7xl mx-auto">
                {/* Header Section */}
                <Header data={data} />

                {/* Tasks Card */}
                <TaskListNumbers data={data} />

                {/* Tasks List */}
                <TaskList data={data} />
            </div>
        </div>
    );
};

export default EmployeeDashboard;
