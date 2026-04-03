import { forwardRef } from "react"
import '../assets/styles/dashboard.css'

const hide = (element)=>{
  element.style.visibility = "hidden";
}
const BudgetForm = forwardRef((props, ref) => {
  return (
    <div ref={ref} id="budget">
      <div id="center-form">
        <div id="form-wrapper">
          <div style={{display:'flex'}}>
            <div style={{width:'90%'}}></div>
            <button onClick={()=> hide(document.getElementById('budget'))} id="cancel-button" style={{width:'10%',height:'40px'}}>X</button>
          </div>
          <form id="form">
            <h5 style={{marginBottom:'20px',fontSize: '30px'}}>{props.item}</h5>
            <input type="text" placeholder='create budget' id="period"/>
            <input type="text" placeholder='assign amount' id="amount"/>
            <button onClick={(e)=> e.preventDefault()} id='submit-form' type="submit">submit</button>
          </form>
        </div>
      </div>
    </div>
  )
});

export default BudgetForm;