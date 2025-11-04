import React from 'react';
import { Link, useLoaderData } from 'react-router';

const UpdateUser = () => {
    const userData = useLoaderData()

    const handleUpdate = (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const email = e.target.email.value

        e.target.reset()

        const updatedUser = {name, email}
        fetch(`http://localhost:3000/user/${userData._id}`, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedUser)
        })
        .then(res => res.json())
        .then(data => {console.log(data)
        })
    }

    return (
        <div>
            update user
            <h1>{userData.name}</h1>
            <form onSubmit={handleUpdate}>
                <input type="text" name='name' defaultValue={userData.name} />
                <br />
                <input type="email" name='email' defaultValue={userData.email} />
                <br />
                <input type="submit" value="Update User" />
            </form>
            <Link to='/' >Go Back</Link>
        </div>
    );
};

export default UpdateUser;