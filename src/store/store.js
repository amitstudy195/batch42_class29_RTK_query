
//import the configurestore from the redux toolkit

import {configureStore} from "@reduxjs/toolkit";

//import the api services
import {userApi} from "../services/userApi";

//create the redux store

export const store = configureStore({
    reducer:{
        //add the RTK query reducer
        [userApi.reducerPath]:userApi.reducer
    },

    //RTK query middleware
    middleware:(getDefaultMiddleware) => getDefaultMiddleware().concat(userApi.middleware)
})