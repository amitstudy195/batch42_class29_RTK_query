
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

//create the API service
export const userApi = createApi({

    //unique key for the reducer
    reducerPath:"userApi",

    //base API URL

    baseQuery:fetchBaseQuery({
        baseUrl:"https://jsonplaceholder.typicode.com/"
    }),

    //define the endpoint

    endpoints:(builder) =>({
        //query to fetch the users
        getUsers:builder.query({
            //api endpoint
            query:()=>"users"
        })
    })
})

//
export const {useGetUsersQuery}=userApi