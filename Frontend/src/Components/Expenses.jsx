import { IoAdd } from 'react-icons/io5';
import '../assets/styles/expenses.css'
import { useEffect, useRef, useState } from 'react';
import ExpenseFormPopUp from './ExpenseFormPopUp';

/**
 * @typedef {Object} Expense
 * @property {string} name
 * @property {number} Amount
 * @property {string} date
 */

/**@type {Expense[]} */
const expenses = [
    {name: 'food', Amount: 5000, date: "2025-07-10"},
    {name: 'transport', Amount: 2000, date: "2025-07-10"},
    {name: 'vacation', Amount: 15000, date: "2025-07-10"},
    {name: 'electricity', Amount: 10000, date: "2025-07-10"}
]

const Expenses = () => {

    const [isNotClicked,setIsNotClicked] = useState(true);
    const formRef = useRef(null);
    const iconRef = useRef(null); 
    
    
    useEffect(()=>{
                if(formRef.current){
                    formRef.current.style.visibility = isNotClicked ? 'hidden' : 'visible';
                     iconRef.current.style.transform = isNotClicked ? 'rotate(0deg)' : 'rotate(45deg)';
                    iconRef.current.style.transition = 'all .5s ease'
                }
    },[isNotClicked])

    const randomColorText = ()=>{   
    const hue = Math.floor(Math.random() * 360);

        return `hsl(${hue}, 70%, 50%)`
    }

        const addClicked = ()=>{
        setIsNotClicked((prev)=> !prev);
    }

  return (
    <div id="expenses-card">
        <ExpenseFormPopUp ref={formRef}/>
        <div id="card-header-expense">
            <h5 id='expenses-heading'>Expenses</h5>
            <div onClick={addClicked} id="add-expense">
                <IoAdd ref={iconRef} id='add-ico-expense'/><p>add expense</p>
            </div>
        </div>
        {expenses.map((e,i)=>{
            return(
                <div id='expenses' key={i}>
                    <p style={{color: randomColorText()}}>{e.name}</p>
                    <p>amount: <strong style={{color:'green'}}>ksh {e.Amount.toLocaleString()}</strong></p>
                    <p>date: <strong>{new Date(e.date).toLocaleDateString()}</strong></p>
                </div>
            )
        })}
    </div>
  )
}

export default Expenses