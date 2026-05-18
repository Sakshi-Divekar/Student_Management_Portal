import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
function EditData(){
    const [id,setStudentId]=useState("");
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const params=useParams();

    const navigate=useNavigate();
    const url="http://localhost:3000/students/"+ params.id;

    useEffect(()=>{
        getDatabyIdInTextBox();
    }, []);

    const getDatabyIdInTextBox=async()=>{

        let response=await fetch(url);
        response=await response.json();
        setStudentId(response.id);
        setName(response.name);
        setEmail(response.email);

    };

    const updateData=async(event)=>{
        event.preventDefault();
        let response=await fetch(url,{
    method:"PUT",

    headers:{
        "Content-Type":"application/json"
    },

    body:JSON.stringify({
        id,
        name,
        email
    })
});
        response=await response.json();
        if(response){
            alert("Data Updated Successfully...");
            window.location.href="/";
        }
    }

    return(
        <>
        <div>
            <h2 className="text-center text-primary">
                Edit & Update Data
            </h2>
                <form
                    className="mx-auto w-50"
                    onSubmit={updateData}
                >

                    <input
                        type="text"
                        value={id}
                        className="form-control"
                        placeholder="Type Your Student_Id"
                        style={{width:"300px"}}
                        onChange={(event)=>setStudentId(event.target.value)}
                    />

                    <br />

                    <input
                        type="text"
                        value={name}
                        className="form-control"
                        placeholder="Type Your Name"
                        style={{width:"300px"}}
                        onChange={(event)=>setName(event.target.value)}
                    />

                    <br />

                    <input
                        type="text"
                        value={email}
                        className="form-control"
                        placeholder="Type Your Email"
                        style={{width:"300px"}}
                        onChange={(event)=>setEmail(event.target.value)}
                    />

                    <br />

                    <button className="btn btn-primary">
                        Update Data
                    </button>

                </form>
            </div>
        </>
    );
}
export default EditData;