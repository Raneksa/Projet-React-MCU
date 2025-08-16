import '../characters.json'
import axios from 'axios'
import {Link} from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
function MCU() {
  const [data , setdata] = useState([])
useEffect(()=> {
  axios.get('http://localhost:8080/characters')
  .then(res => setdata(res.data))
  .catch(err => console.log('Error'))
} ,[])

  return (
      <div className='container'  style ={{display:'flex' , flexDirection:'column', justifyContent:'center'}}> 
          <div>
          </div>
            <h1 style={{color:'#003049' , textAlign:'center' }}>MCU</h1>
        <table style={{border:'solid 4px #fdf0d5',boxShadow:'0px 0px 10px black' ,borderRadius:'20px', overflow:'hidden',backgroundColor:'#003049' , borderCollapse:'separate',margin:'auto' , borderSpacing:'0' ,height:'60vh' , width:'30%'}}>
            <thead> 
              <tr>
                <th style={{backgroundColor:'#fdf0d5 ' ,padding:'1ch', color:'black'}}>Id</th>
                <th style={{backgroundColor:'#fdf0d5 ' ,padding:'1ch', color:'black'}}>Name</th>
                <th style={{backgroundColor:'#fdf0d5 ' ,padding:'1ch', color:'black'}}>Real Name</th>
                <th style={{backgroundColor:'#fdf0d5 ' ,padding:'1ch', color:'black'}} >Universe</th>
                <th style={{backgroundColor:'#fdf0d5 ' ,padding:'1ch', color:'black'}}>Option</th>
              </tr>
            </thead>
            <tbody >
              {data.map((item) => (
                <tr style={{textAlign:'center'}}>
                  <td style={{border:'1px solid',color:'white',borderLeft:'none',borderBottom:'none', padding:'1ch'}}>
                    {item.id}
                  </td>
                  <td style={{border:'1px solid',color:'white',borderBottom:'none',  padding:'1ch'}}>
                    {item.name}
                  </td>
                  <td style={{border:'1px solid',color:'white',borderBottom:'none', padding:'1ch'}}>
                    {item.realName}
                  </td>
                  <td style={{border:'1px solid',color:'white',borderRight:'none',borderBottom:'none',padding:'1ch'}}>
                    {item.universe}
                  </td>
                  <td style={{border:'1px solid',color:'white',borderRight:'none',borderBottom:'none',padding:'1ch' , width:'30%'}}>
                    <button style={{backgroundColor:'#669bbc' , height:'4vh' ,width:'50%' ,borderRadius:'10px' , border:'none',marginLeft:'-1ch',cursor:'pointer' }}>Update</button>
                    <button style={{backgroundColor:'#c1121f' , height:'4vh' ,width:'50%' ,borderRadius:'10px' , border:'none',marginLeft:'1ch' ,cursor:'pointer'}}>Delete</button>
                  </td>
                </tr>               
              ))}
            </tbody>
        </table>
        <Link to={"/create"} style={{margin:'auto'}} >
            <button style={{width:'100%' ,  marginTop:'4ch' , height:'4vh' , boxShadow:'0px 0px 5px black',cursor:'pointer',fontSize:'1.2rem',backgroundColor:'#70e000',paddingLeft:"1.5ch" ,paddingRight:'1.5ch' , borderRadius:'10px',border:'none'}}>Create</button>
        </Link>
      </div>
  )
}
export default MCU