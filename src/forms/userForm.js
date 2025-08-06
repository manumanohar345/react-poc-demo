
import React, { useState } from 'react';

function UserForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });
    const [submittedData, setSubmittedData] = useState(null);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted Data:', formData);
        setSubmittedData(formData);
        setFormData({ name: '', email: '' });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">Submit</button>
            </form>
            <h2>User Form Data</h2>
            {submittedData ? (
                <div>
                    <h3>Submitted Data:</h3>
                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                </div>
            ) : (
                <p>No data submitted yet.</p>
            )}

        </div>

    );
}

export default UserForm;
