import { PieChart,
    Pie,Cell,ResponsiveContainer,
    Tooltip,Legend
 } from "recharts"

const data = [
    {Amount: 2000, date: '2024-10-07'},
    {Amount: 3000, date: '2024-08-07'},
    {Amount: 5000, date: '2024-04-20'},
    {Amount: 10000, date: '2024-04-07'}
]
const MonthlyTransactionsPie = () => {
    const colors = ['#0088FE', '#00C49F','#FFBB28','#FF8042']
  console.log(data);

  //to convert degrees to radians Math.sin(), Math.cos() use radians
  const RADIAN = Math.PI / 180;

  //makes custom labels
  const renderCustomLabel = ({cx, cy, midAngle, outerRadius,percent, date})=>{
    if(percent < 0.05) return null;

    const radius = outerRadius + 35;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
        <text
        x={x}
        y={y}
        fill="#333"
        textAnchor={x > cx ? 'start': 'end'}
        dominantBaseline='central'
        >
        {`${date} (${(percent*100).toFixed(0)}%)`}
        </text>
    )
  }


  const renderCustomLegend = ({payload})=>{
    return(
        <ul
        style={{
            listStyle: 'none', //remove bullet points
            display: 'flex',
            flexDirection: 'column',
            flexWrap: 'wrap',
            gap: '12px',
            padding: 0,
            marginTop: '10px',
            justifyContent: 'center' //center the whole legend
        }}
        >
            {payload.map((entry, index)=>(
                <li
                key={`legend-item-${index}`}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '14px',
                    color: '#333'
                }}
                >
                    <div
                    style={{
                        width: 12,
                        height: 12,
                        backgroundColor: entry.color,
                        borderRadius: '50%',
                        marginRight: 6
                    }} 
                    ></div>
                    <span>{entry.value}</span>
                </li>
            ))}
            
        </ul>
    );
  };

  
    return (
    <div id="pie-chart">
        <h5>Monthly transactions</h5>
        <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
                <Pie
                data={data}
                cx='50%'
                cy='50%'
                dataKey='Amount'
                nameKey='date'
                outerRadius={80}
                innerRadius={10}
                paddingAngle={4}
                label={renderCustomLabel}
                >
                    {data.map((entry, index)=>(<Cell key={`slice-${index}`} fill={colors[index % colors.length]} />))}
                </Pie>
                <Tooltip />
                {/*--custom legend--?*/}
                <Legend content={renderCustomLegend}/>
            </PieChart>
        </ResponsiveContainer>
    </div>
  )
}

export default MonthlyTransactionsPie