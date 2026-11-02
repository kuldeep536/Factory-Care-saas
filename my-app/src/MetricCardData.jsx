import { useState , useEffect } from "react";


export default function useMetricData (){
     const [data , setData] = useState([]); 

     useEffect(() => {
       const fetchData = async ()=>{
        try{
            const response = await fetch('https://dummyjson.com/c/98b0-47f7-4c03-91a9'); 
            const result = await response.json(); 
            setData(result); 
        }
        catch(e){
            console.log(e)
        }
       }
       fetchData();
   
     }, [])
     return {data}
}