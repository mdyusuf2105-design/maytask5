import React, { useState } from 'react'

export default function RegForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        address: "",
        city: "",
        state: "",
        country: "",
        zipCode: ""
    })

    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        setError("")
        setSuccess("")

        if (formData.name === "" ||
            formData.email === "" ||
            formData.phone === "" ||
            formData.password === "" ||
            formData.confirmPassword === "" ||
            formData.address === "" ||
            formData.city === "" ||
            formData.state === "" ||
            formData.country === "" ||
            formData.zipCode === "") 

        {
            setError("All fields are required")
            return
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match")
            return
        }

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters long")
            return
        }

        if (formData.phone.length !== 10) {
            setError("Phone number must be 10 digits long")
            return
        }

        if (formData.zipCode.length !== 5) {
            setError("Zip code must be 5 digits long")
            return
        }

        console.log(formData)

        setSuccess("Form submitted successfully!")

        alert("Form submitted successfully!")
    }

    return (
        <div className="container">

            <form className="form" onSubmit={handleSubmit}>

                <h2>Registration Form</h2>

                {error && (<p className="error" style={{ color: 'red', textDecoration: 'underline'}}>{error}</p>)}

                {success && (<p className="success" style={{ color: 'green' }}>{success}</p>)}

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                />

                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                />

                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                />

                <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                />

                <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                />

                <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter your state"
                />

                <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Enter your country"
                />

                <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="Enter your zip code"
                />

                <button type="submit">SUBMIT</button>

            </form>

        </div>
    )
}