import { IoAdd } from 'react-icons/io5'
import '../assets/styles/budget.css'
import { useState, useRef, useEffect } from 'react'
import BudgetFormPopUp from './BudgetFormPopUp'
//ts-check
/**
 * @typedef {Object} Budget
 * @property {string} title
 * @property {number} totalAllocated
 * @property {number} totalSpent 
 * @property {number} remaining
*/

/**
 * @type {Budget[]}
 */
const budget =[{
    totalAllocated: 100000,
    totalSpent: 50000,
    get remaining(){ return this.totalAllocated - this.totalSpent }
}
]

const Budget = () => {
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
    
        const addClicked = ()=>{        
        setIsNotClicked((prev)=> !prev);
    }

  return (
    <div id="budget-card">
        <BudgetFormPopUp ref={formRef} />
        <div id="card-header-budget">
            <h5 id='title'>Budgets</h5>
            <div onClick={addClicked} id="add-budget">
                <IoAdd ref={iconRef} id='add-ico-budget'/><p>add budget</p>
            </div>
        </div>
        {budget.map(
            /**@param {Budget} b */
            (b,i)=>{
            return(
                <div id='values' key={i}>
                    <p>Allocated: <strong style={{color:'green'}}>ksh {b.totalAllocated.toLocaleString()}</strong></p>
                    <p>Remaining: <strong style={{color:'green'}}>ksh {b.remaining.toLocaleString()}</strong></p>
                </div>
            )
        })}
    </div>
  )
}

export default Budget