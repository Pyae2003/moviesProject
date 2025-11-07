import React, { useEffect } from "react";
import { Card } from "flowbite-react";
import { Link, useParams } from "react-router";
import { api, api_key } from "../api";
import { useDispatch, useSelector } from "react-redux";
import { Selected_Movie, unselect_movie } from "../redux/actions/movie";
import { Spinner } from "flowbite-react";

const Detail = () => {
  const { id } = useParams();
  // console.log(id, api_key);

  const dispatch = useDispatch();

  const onlyOne = async () => {
    let res = await api.get(`/3/movie/${id}?api_key=${api_key}`);
    dispatch(Selected_Movie(res.data));
  };

  useEffect(() => {
    if(id){
      onlyOne();
    }

    return ()=>{dispatch(unselect_movie({}))}
  }, []);

  let movie = useSelector((state) => state.movie.movie);
  // console.log(movie);

  return (
    <div className="flex justify-center items-center min-h-screen ">
      {JSON.stringify(movie) == "{}" ? (
              <Spinner color="info" aria-label="Info spinner example" />
      ) : (
        <div className="max-w-4xl w-full mx-4 text-black p-6 rounded-2xl shadow-lg">
          <div className="flex flex-col md:flex-row gap-6">
            <Link to={"/"}>
              <button className="my-3 bg-gray-500 p-2 rounded">
                <i className="fa-solid fa-arrow-left me-2"></i> Back
              </button>
            </Link>
            <Card
              className="w-full md:w-1/2 rounded-lg object-cover mx-auto p-4"
              imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              horizontal
            >
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {movie.title}
              </h5>
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {movie.original_title}
              </h5>
              <p className="font-normal text-gray-700 dark:text-gray-400">
                {movie.overview}
              </p>
              <div className="my-2">
                <span className="bg-white rounded-xl mx-4 text-black p-2">
                  <i className="fa-solid fa-star  me-2"></i>
                  {Number(movie.vote_average).toFixed(1)}
                </span>
                <span className=" bg-white rounded-xl mx-2 text-black p-2">
                  <i className="fa-solid fa-calendar me-2"></i>
                  {movie.release_date}
                </span>
              </div>
              <div className="my-2">
                <span className=" bg-white rounded-xl mx-4 text-black p-2">
                  <i className="fa-solid fa-users me-2"></i>
                  {movie.vote_count}
                </span>
                <span className=" bg-white rounded-xl mx-4 text-black p-2">
                <i className="fa-solid fa-fire me-2"></i>
                  {Number(movie.popularity).toFixed(1)}
                </span>
              </div>
              <div className="my-2">
                <span className=" bg-white rounded-xl mx-4 text-black p-2">
                  <i className="fa-solid fa-earth-americas me-2"></i>
                  {movie.production_countries[0].name}
                </span>
                 <div  className="my-4"> 
                 <span className=" bg-white rounded mx-4 text-black p-2">
                  <i className="fa-solid fa-language me-2"></i>
                  {movie.origin_country[0]}
                </span>
                 </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
