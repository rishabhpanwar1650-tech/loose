import { useState } from "react";
export default function NewForm() {
    // let [fullname, setfullname] = useState("");
    // let [username, setusername] = useState("");




    // let handlefullname = (event) => {
    //     setfullname(event.target.value);
    // }

    // let handleusername = (event) => {
    //     setusername(event.target.value);
    // }
// bar bar har ek field ke liye alag alag state or handler na bnake hum ek hi state me object ke form me saare fields rkh skte hai
// or ek hi handler se sbka kaam chl skta hai
    let [formData, setformData] = useState({
        fullname : "",
        username : ""
    })

    let handleChange = (event) => {
        let fieldName = event.target.name;
        let fieldValue = event.target.value;
        setformData((currData)=> {
            currData[fieldName] = fieldValue;
            return ({
                ...currData
            })
        })
    }

let handleSubmit = (event) => {
    event.preventDefault();
    alert(`Full Name : ${formData.fullname} , User Name : ${formData.username}`);
};


    return(
        <>
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullname" >Full name</label>
            {/* bhai label ke liye hum input me id use krte hai 
                name tho hum isliye use kr rhe ke event.target.name se fiels pta kr ske jisme change ho rha */}
            <input placeholder="FullName" type="text" value={formData.fullname} onChange={handleChange} id="fullname"/>
            <button>Submit</button>
            <br></br>
            <br></br>
             <label htmlFor="username" >User name</label>
            <input placeholder="userName" type="text" value={formData.username} onChange={handleChange} id="username"/>
            <button>Submit</button>
        </form>
        </>
    )
}