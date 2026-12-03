import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        balance: ""
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!form.name || !form.email || !form.phone || !form.password || !form.confirmPassword || !form.balance) {
            setMessage("Please fill all fields");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        if (Number(form.balance) < 0) {
            setMessage("Initial deposit cannot be negative");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    password: form.password,
                    balance: Number(form.balance)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Registration failed");
                return;
            }

            alert(`Account created successfully. Your account number is ${data.accountNumber}`);
            navigate("/login");
        } catch {
            setMessage("Unable to connect to server");
        }
    };

    return (
        <div className="page-center">
            <div className="card auth-card">
                <h1>BANKORA</h1>
                <h2>Digital Banking Portal</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="balance"
                        placeholder="Initial Deposit"
                        value={form.balance}
                        onChange={handleChange}
                        min="0"
                    />

                    <button type="submit">Register</button>
                </form>

                {message && <p className="error">{message}</p>}

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;