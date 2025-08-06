import React, { useEffect, useState } from "react";

function GetApiData() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error);
                setLoading(false);
            });
    }, []);
    return (
        <div>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {data.map(item => (
                        <li key={item.id}>
                            {item.name} &nbsp;
                            {item.username}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
export default GetApiData;