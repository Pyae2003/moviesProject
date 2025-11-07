import { actions } from ".."

export const Fetch_All_Movies =(movies) => {
    return {
        type : actions.FetchMovies,
        payload :movies
    }
};

export const Selected_Movie = (movie) => {
    return {
        type : actions.Selected,
        payload : movie
    }
}

export const unselect_movie = (movie) => {
    return {
        type : actions.UnSelected_Movie,
        payload : movie
    }
}