import "./FormStyle.css"
import Modal from "./Modal";
import { useState } from "react";

export default function FirstForm(){
    const [loanInputs, setLoanInputs] = useState({
        name:"",
        phoneNumber:"",
        age:"",
        isEmployee:false,
        salaryRange:"",
    });
    return(
        <div className="flex" style={{flexDirection:'column'}} >
            <form id="first-form" className="flex" style={{flexDirection:'column'}}>
                <h1>Requesting a loan</h1>
                <hr></hr>

                <label>Name:</label>
                <input value={loanInputs.name} 
                onChange={(event) =>{
                    setLoanInputs({...loanInputs, name: event.target.value})
                }}
                />

                <label>Phone Number:</label>
                <input value={loanInputs.phoneNumber}
                onChange={(event)=>{
                    setLoanInputs({...loanInputs, phoneNumber: event.target.value});
                }}/>

                <label>Age:</label>
                <input value={loanInputs.age}
                onChange={(event)=>{
                    setLoanInputs({...loanInputs,age:event.target.value})
                }}/>

                <label style={{marginTop:'30px'}}>Are you an employee?</label>
                <input type="checkbox" checked={loanInputs.isEmployee}
                onChange={(event)=>{
                    setLoanInputs({...loanInputs,isEmployee:event.target.checked})
                }}/>

                <label>Salary:</label>
                <select value={loanInputs.salaryRange}
            onChange={(event)=>{
                setLoanInputs({...loanInputs,salaryRange: event.target.value})
            }}>
                    <option>Less than 500$</option>
                    <option>Between 500$ and 2000$</option>
                    <option>Above 2000$</option>
                </select>
                <botton  id="submit-loan-btn">Submit</botton>
            </form>
           {/*<Modal/>**/}
        </div>

    );
}