import React from 'react'
import {useState,useEffect} from 'react'
import '../assets/css/search.css'
import List from '../components/List'

function Search() {

  const [search,setSearch] = useState('');
  const [data,setData] = useState([]);
  const [success,setSuccess] = useState(null);

  useEffect(()=>{
       async function CallApi(){
        try{
           const res = await fetch('https://foodapp.42web.io/api/food-list');
           const response = await res.json();
           console.log(response);
           setData(response.data);
           setSuccess(response.success);
        }catch(error){
            setSuccess(false);
            console.log('Error occured',error);
        }
       }
       CallApi();
  },[])

  const filteredData = data.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <>

    <div className="search-wrapper">
      <input 
        type="text"
        placeholder="Search..."
        className="search-input"
        onChange={(e)=>setSearch(e.target.value)}
        value={search}
      />
    </div>

    <List filteredData={filteredData} />
  
         </>
  )
}

export default Search
