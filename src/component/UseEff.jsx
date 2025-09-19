import React, { useEffect, useState } from 'react'

export default function UseEff() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = ("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok")
                }
                return response.json()
            })
            .then(data => {
                setUsers(data)
                setLoading(false)
                console.log("7mincode", data)
            })
            .catch(err => {
                // setError(err.message);
                setLoading(false)
            });
    }, []);
    if (loading) return <p>Loading...</p>
    if (error) return <p>Error  : {error}</p>
    return (
        <div>
            <h1>UserList</h1>
            <ul>
                {users.map(user =>(
                    <li key={user.id}>{user.title}</li>
                ))}
            </ul>
        </div>
    )
}
