import React from 'react'
import Table from 'react-bootstrap/Table';

import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import { deleteProjectAPI } from './AllApi';
function Viewproject({getProject,setdeleteproject}) {
    
         const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
      const [projectDetails,setprojectDetails] = useState({projectName:getProject?.projectName,projectManager:getProject?.projectManager,github:getProject?.github,teamMembers:[],startDate:"",endDate:"",status:"",budget:""})
    const handleDelete=async(id)=>{
        try{
            const result = await deleteProjectAPI(id)
            console.log("delete",result);
            setdeleteproject(result)
        }
        catch(err){
            console.log(err);
            
        }
    }
  return (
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
          <input value={getProject?.projectName} onChange={(e)=>{setprojectDetails({...projectDetails,projectName:e.target.value})}} placeholder='Enter the Project name' className='form-control' type="text" /><br />
           <input value={getProject?.projectManager} onChange={(e)=>{setprojectDetails({...projectDetails,projectManager:e.target.value})}} placeholder='Enter the Manager name' className='form-control' type="text" /><br />
            <input value={getProject?.teamMembers} onChange={(e)=>{setprojectDetails({...projectDetails,teamMembers:e.target.value.split(' ')})}} placeholder='Team Members' className='form-control' type="text" /><br />
             <input value={getProject?.startDate} onChange={(e)=>{setprojectDetails({...projectDetails,startDate:e.target.value})}} placeholder='Starting date of project' className='form-control' type="date" /><br />
                  <input value={getProject?.endDate} onChange={(e)=>{setprojectDetails({...projectDetails,endDate:e.target.value})}} placeholder='Ending date of project' className='form-control' type="date" /><br />
                       <input value={getProject?.status} onChange={(e)=>{setprojectDetails({...projectDetails,status:e.target.value})}}placeholder='Current Status of project ' className='form-control' type="text" /><br />
                            <input value={getProject?.github} onChange={(e)=>{setprojectDetails({...projectDetails,github:e.target.value})}} placeholder='github link' className='form-control' type="text" /><br />
                             <input value={getProject?.budget} onChange={(e)=>{setprojectDetails({...projectDetails,budget:e.target.value})}} placeholder='Budget of project ' className='form-control' type="text" /><br />
                            
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button  style={{backgroundColor:"rgba(119, 77, 14, 1)",color:"white",fontWeight:"bold",border:"none"}} variant="primary">Save</Button>
        </Modal.Footer>
      </Modal>
  
        
           <Table striped bordered hover>
      <thead>
        <tr>
          
          <th>Project Name</th>
          <th>Manager</th>
          <th>Team members</th>
           <th>Start Date</th>
            <th>Ending Date</th>
            <th>Status</th>
              <th>Github </th>
                <th>Budget</th>
                
        </tr>
      </thead>
    {getProject.length >0 ? getProject.map(item=>( <tbody>
        <tr>
         
          <td>{item.projectName}</td>
          <td>{item.projectManager}</td>
           <td>{item.teamMembers}</td>
          <td>{item.startDate}</td>
           <td>{item.endDate}</td>
             <td>{item.status}</td>
                <td>{item.github}</td>
                 <td>{item.budget}</td>
               
                 <td><button onClick={handleShow} className='btn'>
                    <i class="fa-solid fa-pen-to-square"></i></button></td>
                  <td><button onClick={(e)=>handleDelete(item._id)} className='btn'>
                    <i class="fa-solid fa-trash"></i></button></td>
     
        </tr>
    
      </tbody>)) : 
      <h1>No project to display</h1>
      }
    </Table>
    </div>
  )
}

export default Viewproject