import { useState } from "react";

function AddNewData(){

    const [studentId,setstudentId]=useState("");
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");

    const AddStudent = async (e) => {

        e.preventDefault();

        console.log(studentId,name,email);

        const url = "http://localhost:3000/students";

        let response = await fetch(url,{
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                id: studentId,
                name: name,
                email: email
            })
        });

        response = await response.json();

        if(response){
            alert("New Students Added...");
        }
    };

    return(
        <>
            <h2 className="text-center text-primary">
                Add new Data into API
            </h2>

            <div>
                <form
                    className="mx-auto w-50"
                    onSubmit={AddStudent}
                >

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Type Your Student_Id"
                        style={{width:"300px"}}
                        onChange={(event)=>setstudentId(event.target.value)}
                    />

                    <br />

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Type Your Name"
                        style={{width:"300px"}}
                        onChange={(event)=>setName(event.target.value)}
                    />

                    <br />

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Type Your Email"
                        style={{width:"300px"}}
                        onChange={(event)=>setEmail(event.target.value)}
                    />

                    <br />

                    <button className="btn btn-primary">
                        Add New Data
                    </button>

                </form>
            </div>
        </>
    );
}

export default AddNewData;