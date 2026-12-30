import axios from "axios";
import './App.css'
import { useState } from "react";

function App() {
  const[movie,setMovie]=useState([])
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState("")
  const[search,setSearch]=useState("")

const API_URL=`https://www.omdbapi.com/?s=${search}&apikey=e5be56a2`

const getMovies = async (e) => {
  e.preventDefault()
  try {
    setLoading(true)
    setError("")
    const response = await axios.get(API_URL)
    console.log(response.data);
if (response.data.Response==="True") {
  setMovie(response.data.Search)
  
}

else{
  setMovie([])
  setError(response.data.Error)
}

  } 
  
  catch (error) {
    console.log(error);
    setError("something went wrong. please try again.")
  }

  finally{
    setLoading(false)
  }
}



return (
  <div className="border border-[#D4AF37] w-full rounded-md p-4 	bg-[#3B1018]">
    <div className="rounded-md shadow-xl p-5 ">
      
   <p className="font-bold text-3xl text-[#F5EBDD] mb-2">
  Find Your Movie
</p>


    <form onSubmit={getMovies}>
      <input
        type="text"
        placeholder="Movie name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-[#D4AF37] p-1 rounded-sm shadow-xl bg-[#581C27] mt-3"
      />
<br />
      <button type="submit"
      className="mt-2 border border-[#D4AF37] p-1 rounded bg-[#E8D5B7] hover:scale-105 transition-all hover:-translate-y-1 duration-300">Search</button>
    </form>
</div>
    {loading && <p>Loading....</p>}

    {error && <p>{error}</p>}

    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {movie.map((movie) => (
 <div key={movie.imdbID}>
 



    <img
      src={
       movie.Poster !== "N/A" ? movie.Poster: "https://placehold.co/300x450?text=No+Poster"
            }
 alt={movie.Title}
  className="rounded-md border border-[#D4AF37]
  hover:scale-105 transition-all hover:-translate-y-1 duration-300"
          />

<p className="text-[#F5EBDD] font-bold text-xl p-2">{movie.Title}</p>
<p className="	text-[#D4AF37] text-sm px-2 pb-3">{movie.Year}</p>


        </div>
      ))}
    </div>
  </div>
);
}

export default App;