import React, { use, useState } from "react";
import {motion} from 'framer-motion';
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import api from "../../../api";

export default function Login(){
    const [username, setUsername] = useState();
    const [password,setPassword] = useState();
    const [loading,setLoading] = useState(false);
    const nav = useNavigate();

     const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      nav("/");
    } catch (err) {
      alert(err?.response?.data || "Login failed");
    } finally {
      setLoading(false);
    }
  };

    return(
        <div className="auth-root">
                <motion.section
                    initial={{opacity:0, y:6}}
                    animate={{opacity:1, y:0}}
                    className="card auth-card"
                >   
                    <h2>Welcome back</h2>
                    <p className="small">Sign in to manage posts, comment and like.</p>
                    <form className="auth-form">
                        <label>Username
                            <input
                                className="input"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                            
                        </label>
                        <label>Password
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input"
                                required
                            />
                        </label>
                        <div className="row-between">
                            <button onClick={submit} className="btn" disabled={loading}>{loading ? "Signing In..." : "SignIn"}</button>
                            <Link className="small" to="/register">Create Account</Link>
                        </div>
                    </form>
                </motion.section>
        </div>
    )
}