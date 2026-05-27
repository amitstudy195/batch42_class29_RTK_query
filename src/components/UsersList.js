
import {useGetUsersQuery} from "../services/userApi";

import React from 'react'

function UsersList() {

    //call the api using the hook

    const {data, error, isLoading} = useGetUsersQuery();

    //loading state
    if(isLoading){
        return <h2>Loading the users....please wait</h2>
    }
    if(error){
        return <h2>Error fetching the users....</h2>
    }
  return (
    <div>

        <h2>UsersList</h2>
        <ul>
            {data.map((user)=>(
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    </div>
  )
}

export default UsersList