import axios from 'axios'
const getUsers=asinc=()=>{
    try{
      const res=await.axios.get("http://localhost:3000/api/students")
      return res.data
    }
    catch(error){
       throw error
    }
}

export {getUsers}








