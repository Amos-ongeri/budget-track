import { forwardRef } from "react"
import '../assets/styles/budget.css'

const BudgetFormPopUp = forwardRef((props,ref) => {
  return (
    <div ref={ref} id="add-form-budget">
        <h5>budget</h5>
        <input type="text" placeholder='for what month?' id="which-budget"/>
        <input type="number" placeholder='amount?' id="budget-amount"/>
        <input type="date" name="date" id="date" placeholder='what is the date of creation?' />
        <button id='submit'>finish</button>
    </div>
  )
});

export default BudgetFormPopUp;