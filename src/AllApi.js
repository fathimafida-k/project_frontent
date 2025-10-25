import commonAPI from "./commonAPI";
import SERVER_URL from "./SERVER_URL";

export const addProjectAPI=async(reqBody)=>{

    return await commonAPI('post',`${SERVER_URL}/add-project`,reqBody)

}
export const getProjectAPI=async()=>{

    return await commonAPI('get',`${SERVER_URL}/get-project`,{})

}
export const deleteProjectAPI=async(id)=>{

    return await commonAPI('delete',`${SERVER_URL}/delete-project/${id}`,{})

}