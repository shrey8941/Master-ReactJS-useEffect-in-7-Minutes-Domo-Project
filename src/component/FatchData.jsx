import React, { use, useEffect, useState } from "react";


export default function FatchData() {
    const [user, setUser] = useState(null);
    const [loaing, setLoading] = useState(true);

    const fetchUser = () => {
        setLoading(true)
        fetch("https://fakestoreapi.com/products/1")
            .then(res => res.json())
            .then((data) => {
                console.log(data)
                setUser(data)
                setLoading(false)
            })
            .catch(() => setLoading(false))
    };
    useEffect(() => {
        fetchUser()
    }, [])
    if (loaing) return <p>Loading...</p>
    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            {user && (
                <>
                    <h1>{user.title}</h1>
                    <p>{user.description}</p>
                    <img
                        src={user.image}
                        alt={user.title}
                        style={{ width: "200px", borderRadius: "10px", marginTop: "10px" }}
                    />
                    <p><strong>Price:</strong> {user.price}</p>
                    <p><strong>Catagory</strong> {user.category}</p>
                    <p><strong>Rating:</strong> {user.rating.rate} ⭐  ({user.rating.count})</p>
                </>
            )}
        </div>
    )
}

