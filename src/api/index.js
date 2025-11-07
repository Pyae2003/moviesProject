import axios from 'axios';


export const api_key = "5c9e9e4c5954e2776f49b87f46dce3e2";

export const api = axios.create({
    baseURL : "https://api.themoviedb.org/",
})