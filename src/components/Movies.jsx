import React from "react";
import CardMovies from "./CardMovies";
import { useSelector } from "react-redux";


const Movies = () => {

  let topMovies = [];
  topMovies = useSelector((state) => state.movie.movies);
  // console.log(topMovies)
  
  return (
    <div className="container mx-auto mt-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 sm:grid-cols-1 gap-2 ">
       {
        topMovies.length > 0 ? topMovies.map((movie) => <CardMovies key={movie.id} movie={movie}/> ): <h1>loading...</h1>
       }
      </div>
    </div>
  );
};

export default Movies;
