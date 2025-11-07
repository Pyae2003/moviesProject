import React from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";
const CardMovies = ({ movie }) => {
    // console.log(movie)
  return (
    <div className="">
      <Link to={`movies/detail/${movie.id}`}>
        <div className="max-w-sm h-[500px]">
          <Card
            className="max-w-sm "
            imgAlt="Meaningful alt text for an image that is not purely decorative"
            imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          >
            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {movie.title}
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
              {movie.overview.slice(0,100)}...
            </p>
            <div>
               <span className="bg-white rounded mx-4 text-black p-2">
                    <i className="fa-solid fa-star  me-2"></i>
                     {Number(movie.vote_average).toFixed(1)}
               </span>
               <span className=" bg-white rounded mx-2 text-black p-2">
                     <i className="fa-solid fa-calendar me-2"></i>
                     {movie.release_date}
               </span>
               {/* <span className=" bg-white rounded mx-4 text-black p-2">
                    <i className="fa-solid fa-users me-2"></i>
                    {movie.vote_count}
               </span>
                */}
            </div>
          </Card>
        </div>
      </Link>
    </div>
  );
};

export default CardMovies;
