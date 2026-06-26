import { useState } from "react";
import axios from "axios";

import {
    AuthBox,
    AuthContainer,
    AuthTitle,
    AuthInput,
    AuthButton,
    AuthSwitch
} from "./styled";

export const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRegister = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await axios.post("http://localhost:3001/user/register", {
                name,
                email,
                password
            });

            console.log("Registered:", res.data);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthBox>
            <AuthContainer>
                <AuthTitle>Register</AuthTitle>

                <AuthInput
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <AuthInput
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <AuthInput
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <AuthButton onClick={handleRegister} disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </AuthButton>

                <AuthSwitch to="/login">
                    Already Have Account
                </AuthSwitch>
            </AuthContainer>
        </AuthBox>
    );
};