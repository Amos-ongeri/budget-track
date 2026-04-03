import '../assets/styles/dashboard.css'
import { useRef} from "react";
import BudgetForm from '../Components/BudgetForm';
import {
     ResponsiveContainer, 
     BarChart,
     Bar,
     Tooltip,
     CartesianGrid,
     XAxis,
     YAxis,
    } from "recharts"
import { IoAdd } from 'react-icons/io5';
import ExpenseForm from '../Components/ExpenseForm';

const budget =[{
    totalAllocated: 100000,
    totalSpent: 50000,
    get remaining(){ return this.totalAllocated - this.totalSpent }
}
]

    const spending_data = [
    {day:'mon', amount:4000},
    {day:'tue', amount:8000},
    {day:'wed', amount:500},
    {day:'thur', amount:1000},
    {day:'fri', amount:4000},
    {day:'sat', amount:15000},
    {day:'sun', amount:6000},
]

const Dashboard = ()=>{

    const iconRefe = useRef(null);
    const iconRefb = useRef(null);
    const budgetFormRef = useRef();
    const expenseFormRef = useRef();

    const displayBudgetForm = ()=>{
        budgetFormRef.current.style.visibility = "visible";
    }
    const displayExpenseForm = ()=>{
        expenseFormRef.current.style.visibility = "visible";
    }
    return(
        <div id="dash">
        <BudgetForm ref={budgetFormRef} item={"Budget"}/>
        <ExpenseForm ref={expenseFormRef} item={"Expense"}/>
        <div id="budget-card">
            <div id="card-header-budget">
                <h5 id='title'>Budgets</h5>
                <div onClick={displayBudgetForm} id="add-budget">
                    <IoAdd ref={iconRefb} id='add-ico-budget'/><p>add budget</p>
                </div>
            </div>
            {budget.map((b,i)=>{
                return(
                    <div id='values' key={i}>
                        <p>Allocated: <strong style={{color:'green'}}>ksh {b.totalAllocated.toLocaleString()}</strong></p>
                        <p>Remaining: <strong style={{color:'green'}}>ksh {b.remaining.toLocaleString()}</strong></p>
                    </div>
                )
            })}
        </div>
        <div id="expenses-card">
            <div id="card-header-expense">
                <h5 id='expenses-heading'>Expenses</h5>
                <div onClick={displayExpenseForm} id="add-expense">
                    <IoAdd ref={iconRefe} id='add-ico-expense'/><p>add expense</p>
                </div>
            </div>
            <div className='expense-item'><p>Total : </p><p>Ksh 2,000,000</p></div>
            <div className='expense-item'><p>Resent : </p><p>Ksh 3,000</p></div>
        </div>
        <div id="chart">
            <h3>Spending trend</h3>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={spending_data}>
                    <CartesianGrid stroke="#ccc" strokeDasharray='5 5'/>
                    <XAxis dataKey='day'/>
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey='amount' fill="#3b82fc" radius={[4, 4, 0, 0]}/>
                </BarChart>
            </ResponsiveContainer>
        </div>
        </div>
    )
}

export default Dashboard;