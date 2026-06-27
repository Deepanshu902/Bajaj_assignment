import { useState } from "react"


function App() {

  const [data,setData] = useState([]);

  const handleSubmit=(e) =>{
      e.preventDefault();
      setData([...data])
      const datatoshow = await fetchdata();
  }

  async function fetchdata(){
    try{
      const response  = await fetch(`http://localhost:3000/bfnl`,{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json'
        }
      })
    } catch(error){
      console.error("Error while fetching");
      
    }
  }
 

  return (
  <>

  <form onSubmit={handleSubmit}></form>
    <input type="textarea" placeholder="Enter your data" />
    <button type="submit">Submit data</button>
  </>
  )
}

export default App
