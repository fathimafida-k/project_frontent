import React, { useEffect, useState } from 'react'
import Add from './Add'
import Viewproject from './Viewproject'
import { getProjectAPI } from './AllApi'

function Home() {
    const[ getProject,setgetProject] = useState([])
  const [deleteproject,setdeleteproject] = useState([])
    useEffect(() => {
    getProjects()
    }, [])
    
    const getProjects=async()=>{
        try{
         const result = await getProjectAPI()
         console.log("data",result);
         if(result.status==200){
            setgetProject(result.data)
            
         }
         
        }
        catch{
            console.log(err);
            
        }
    }
    
  return (
    <div >
        <h1 className='text-center' style={{color:"rgba(207, 137, 33, 1)"}}>Project Management System</h1>
      <div className='mt-5 ms-5'>
          <Add/>
      </div>
        <div className='mt-5 ms-5'>
          <Viewproject getProject = {getProject} setdeleteproject={setdeleteproject}/>
      </div>
       
    </div>
  )
}

export default Home