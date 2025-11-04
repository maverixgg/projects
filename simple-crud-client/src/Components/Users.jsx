import React, { use, useState } from 'react';
import User from './User';
import { Link } from 'react-router';

const Users = ({ usersPromise }) => {

    const allUsers = use(usersPromise)
    const [users, setUsers] = useState(allUsers)

    const handleUser = (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const email = e.target.email.value
        const newUser = { name, email }

        console.log(name, email)
        e.target.reset()

        fetch('http://localhost:3000/user', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
            .then(res => res.json())
            .then(data => {
                console.log('added user', data)
                if (data.insertedId) {
                    newUser._id = data.insertedId
                    alert("successfully user added to the database")
                    setUsers([...users, newUser])
                }
            })
    }

    const handleDelete = (id) => {
        console.log(id, "clicked")
        fetch(`http://localhost:3000/user/${id}`, {
            method: 'DELETE'
        }).then(res => res.json())
            .then(data => {console.log(data)
                setUsers(users.filter(user => user._id != id))
            })
    }

    return (
        <div>
            <form onSubmit={handleUser}>
                <input type="text" name="name" id="" placeholder='Name' />
                <br />
                <input type="text" name="email" id="" placeholder='Email' />
                <br />
                <input type="submit" value="Add User" />
            </form>

            <h1>
                {users.length}
            </h1>
            <ul>
                {
                    users.map(user => <p key={user._id}> {user.name}
                        <button onClick={() => handleDelete(user._id)}>X</button>
                        <Link to={`/edit/${user._id}`}>Edit</Link>
                    </p>)
                }
            </ul>
        </div>
    );
};

export default Users;