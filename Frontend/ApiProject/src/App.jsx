import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import DisplayData from './DisplayData'
import AddNewData from './AddNewData'
import EditData from './EditData'



function App() {
  

  return (
    <>
    <div className='container text-center'>
      <Link className="btn btn-primary me-4" to="/">
      Display Data</Link>
      
      <Link className="btn btn-secondary" to="/add">
      Add New Data</Link>
    </div>

    <Routes>
      <Route path="/" element={<DisplayData />}/>
      <Route path="/add" element={<AddNewData />}/>
      <Route path="/edit/:id" element={<EditData />}/>
    </Routes>
    </>
  )
}

export default App;
