import React from 'react'
import "./App.css" 
import {useState} from 'react'

const App = () => {
  const [search,setSearch]=useState("");
  const [result,setResult]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);
 async function searchMovie(e){
    e.preventDefault();
    let apikey="fddc6295";
    let url=`https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
    try{
      setLoading(true);
      const res=await fetch(url);
      if(!res.ok) throw new Error("Movie not found");
      const data=await res.json();
      setResult(data);
      console.log(data);


    }catch(err){
      setError(err.message);

    }finally{setLoading(false)}

  }
  return (<>
  <div className="container">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>

      <input type="search" value={search}
      onChange={(e)=>setSearch(e.target.value)}/>
      <button>Search</button>
    </form>
    <div className='movie-list'>
      {result && (<div>
        {result.Search.map((val)=>(
          <div className='moive' >
            <img src={val.Poster} alt=""/>
            <h2>{val.title}</h2>
          </div>
        ))}

      </div>)}
    </div>
  </div>
  </>)
}

export default App