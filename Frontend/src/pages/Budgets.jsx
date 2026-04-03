import '../assets/styles/budgets.css'
import { MdEdit } from "react-icons/md"


const BudgetList = () => {

  const budgets = [
    {For: 'Glossary', Amount: 20000, date: '2024-04-07'},
    {For: 'Thrift shopping', Amount: 20000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 2000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 30000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 2000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 20000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 20000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 6000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 10000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 40000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 2000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 20000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 5000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 4000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 1000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 2500, date: '2024-04-07'},
    {For: 'Holyday', Amount: 1000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 15000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 3000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 600, date: '2024-04-07'},
    {For: 'Holyday', Amount: 900, date: '2024-04-07'},
    {For: 'Holyday', Amount: 1000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 3000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 5000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 6000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 10000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 7000, date: '2024-04-07'},
    {For: 'Holyday', Amount: 2000, date: '2024-04-07'},
]

  return (
    <div id="parent">
        <table id="table">
          <thead>
            <tr>
              <td className="head-row">Budget</td>
              <td className="head-row">Allocated</td>
              <td className="head-row">Date Created</td>
            </tr>
          </thead>
          {budgets.map((b,i)=>(
            <tr key={i}>
              <td>{b.For}</td>
              <td>{b.Amount.toLocaleString()}</td>
              <td>{b.date}</td>
              <button id="edit">
                <MdEdit size={20} fill="#4682B4"/><p>Edit</p>
              </button>
            </tr>
          ))}
        </table>
    </div>
  )
}

export default BudgetList;