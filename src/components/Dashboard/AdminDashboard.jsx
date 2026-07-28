import AllTask from "../others/AllTask";
import CreateTask from "../others/CreateTask";
import Header from "../others/Header";

const AdminDashboard = ({data}) => {
    return (
        <div className="bg-slate-950 h-fit pb-10 w-screen">
            <div className="max-w-7xl mx-auto">
                <Header data={data}/>

                <CreateTask />
                <AllTask />
            </div>
        </div>
    );
};

export default AdminDashboard;
