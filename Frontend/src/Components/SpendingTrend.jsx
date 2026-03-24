import {
     LineChart, 
     Line, 
     XAxis, 
     YAxis, 
     CartesianGrid, 
     Tooltip, 
     ResponsiveContainer } from "recharts"
import '../assets/styles/dashboard.css'     

const SpendingTrend = () => {
    const spending_data = [
    {day:'mon', amount:4000},
    {day:'tue', amount:8000},
    {day:'wed', amount:500},
    {day:'thur', amount:1000},
    {day:'fri', amount:4000},
    {day:'sat', amount:15000},
    {day:'sun', amount:6000},
]

  return (
    <div id="chart">
        <h3>Spending trend</h3>
        <ResponsiveContainer width="100%" height={250}>
            <LineChart data={spending_data}>
                <CartesianGrid stroke="#ccc" strokeDasharray='5 5'/>
                <XAxis dataKey='day'/>
                <YAxis />
                <Tooltip />
                <Line dataKey='amount' fill="#3b82fc" radius={[4, 4, 0, 0]}/>
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}

export default SpendingTrend