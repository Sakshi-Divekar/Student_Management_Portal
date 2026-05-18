import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DisplayData(){
    const navigate=useNavigate();

    const [studentData,setStudentData]=useState([]);
    useEffect(()=>{
        renderData();
    },[]);
    async function renderData(){
        const url="http://localhost:3000/students";
        let response=await fetch(url);
        response=await response.json();
        setStudentData(response);
        
    }

    const deleteData=async (studentId)=>{
        const url="http://localhost:3000/students";
        let response=await fetch(url+"/"+studentId,{
            method:"delete",
        });
        response=await response.json();
        if(response){
            alert("Record Deleted...");
            renderData();
        }
    };
    const editData=(studentId)=>{
            navigate("/edit/"+studentId);
    }
    return(

        <>
        <h2 className="text-center text-primary">
            Fetching Data From API</h2>
            <table className="table table-hover mx-auto w-50">
                <thead>
                    <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        studentData.map((students)=>(
                            <tr key={students.id}>
                                <td>{students.id}</td>
                                <td>{students.name}</td>
                                <td>{students.email}</td>
                                <td>
                                    <button onClick={()=>deleteData(students.id)} className="btn btn-danger">
                                        Delete
                                    </button>
                                </td>
                                <td>
                                    <button onClick={()=>editData(students.id)} 
                                    className="btn btn-warning">
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    );
}

export default DisplayData;