import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addProjectAPI } from './AllApi';
function Add() {

    const [projectDetails,setprojectDetails] = useState({projectName:"",projectManager:"",github:"",teamMembers:[],startDate:"",endDate:"",status:"",budget:""})
    console.log(projectDetails);
    
     const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const handleUpload=async()=>{
     const {projectName,projectManager,github,teamMembers,startDate,endDate,status,budget} = projectDetails
     if(projectName&&projectManager&&github&&teamMembers&&startDate&&endDate&&status&&budget){
     try{
        const result = await addProjectAPI(projectDetails)
        console.log(result);
        if(result.status==200){
            setprojectDetails(result.data)
            handleClose()
            alert("Project added successfully")
        }
        
     }
     catch(err){
        console.log(err);
        
     }
     }
     else{
        alert("Enter the field completely")
     }
  
  }
  return (
    <div>
        <button onClick={handleShow} className='btn'  style={{backgroundColor:"rgba(119, 77, 14, 1)",color:"white",fontWeight:"bold"}}>Add Project</button>

        <div>
        

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title style={{color:"rgba(207, 137, 33, 1)"}}>Project Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input onChange={(e)=>{setprojectDetails({...projectDetails,projectName:e.target.value})}} placeholder='Enter the Project name' className='form-control' type="text" /><br />
           <input onChange={(e)=>{setprojectDetails({...projectDetails,projectManager:e.target.value})}} placeholder='Enter the Manager name' className='form-control' type="text" /><br />
            <input onChange={(e)=>{setprojectDetails({...projectDetails,teamMembers:e.target.value.split(' ')})}} placeholder='Team Members' className='form-control' type="text" /><br />
             <input onChange={(e)=>{setprojectDetails({...projectDetails,startDate:e.target.value})}} placeholder='Starting date of project' className='form-control' type="date" /><br />
                  <input onChange={(e)=>{setprojectDetails({...projectDetails,endDate:e.target.value})}} placeholder='Ending date of project' className='form-control' type="date" /><br />
                       <input onChange={(e)=>{setprojectDetails({...projectDetails,status:e.target.value})}}placeholder='Current Status of project ' className='form-control' type="text" /><br />
                            <input onChange={(e)=>{setprojectDetails({...projectDetails,github:e.target.value})}} placeholder='github link' className='form-control' type="text" /><br />
                             <input onChange={(e)=>{setprojectDetails({...projectDetails,budget:e.target.value})}} placeholder='Budget of project ' className='form-control' type="text" /><br />
                            
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button onClick={handleUpload} style={{backgroundColor:"rgba(119, 77, 14, 1)",color:"white",fontWeight:"bold",border:"none"}} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>
  
        </div>
    </div>

    
  )
}

export default Add