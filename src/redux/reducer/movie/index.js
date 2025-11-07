import { actions } from "../../actions"


const initial = {
    movies : [
    ],
    movie :{}
}

export const movieReducer = (state =initial,{type,payload})=>{

    switch(type){
        case actions.FetchMovies:
            return {...initial,movies : payload};
        case actions.Selected:
            return {...initial,movie : payload};
        case actions.UnSelected_Movie:
            return {...initial,movie : payload}
        default :
            return state ;
    }

};