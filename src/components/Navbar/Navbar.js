import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        navigate("/login")
    }

    return (
        <nav className="nav">
            <div className="nav-inner">
                <Link to="/" className="brand">
                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        className="logo"
                    >
                        <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden>
                            <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#g"></rect>
                            <defs>
                                <linearGradient id="g" x1="0" x2="1">
                                    <stop offset="0" stopColor="#7b61ff" />
                                    <stop offset="1" stopColor="#ff6b6b" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>
                    <span className="title">Blob App</span>
                    <div className="nav-actions">
                        <Link to="/" className="nav-link">Explore</Link>
                        {token ? (
                            <>
                                <Link to="/create" className="btn small-btn">Create</Link>
                                <div className="profile">
                                    <span className="username"> @{username}</span>
                                    <motion.button
                                        className="btn ghost"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={logout}
                                    >
                                        Logout
                                    </motion.button>
                                    {/* <button onClick={logout} className="btn ghost">Logout</button> */}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="nav-link">Login</Link>
                                <Link to="/register" className="btn small-btn">Sign Up</Link>
                            </>
                        )}
                    </div>
                </Link>
            </div>
        </nav>
    )
}