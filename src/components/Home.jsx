import React, { useEffect } from 'react'
import Movies from './Movies'
import { api, api_key } from '../api'
import { useDispatch, useSelector } from 'react-redux'
import { Fetch_All_Movies } from '../redux/actions/movie'

const Home = () => {
  const dispatch = useDispatch();
  const movies  = async()=>{
    const data = await api.get(`/3/movie/now_playing?api_key=${api_key}&language=en-US&page=1`);
    dispatch(Fetch_All_Movies(data.data.results));
  };
  
  useEffect(()=>{
    movies();
  },[]);

  return (
    <div>
        <Movies/>
    </div>
  )
}

export default Home