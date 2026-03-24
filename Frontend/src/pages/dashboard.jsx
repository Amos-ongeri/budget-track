import Navigation from "../Components/navigation";
import '../assets/styles/dashboard.css'
import Budget from "../Components/Budget";
import Expenses from "../Components/Expenses";
import SpendingTrend from "../Components/SpendingTrend";
import TopBar from "../Components/TopBar";

const Dashboard = ()=>{
    return(
        <div id="dash">
            <Budget />
            <Expenses />
            <SpendingTrend />
        </div>
    )
}

export default Dashboard;