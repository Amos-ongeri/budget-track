import { forwardRef } from "react"

const ExpenseFormPopUp = forwardRef((props,ref) => {
  return (
    <div ref={ref} id="add-form-expenses">
        <h5>expense</h5>
        <input type="text" placeholder='which expense?' id="which"/>
        <input type="number" placeholder='amount?' id="expense-amount"/>
        <input type="date" name="date" id="date" placeholder='what is the date of creation?' />
        <button id='submit'>finish</button>
    </div>
  )
});

export default ExpenseFormPopUp