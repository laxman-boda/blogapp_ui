import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import api from '../../../api';
import "../Login/Login.css";

export default function Register(){
    const [form,setForm] = useState({username:"",email:"",password:"",fullname:""});
    const [loading,setLoading] = useState(false);
    const nav = useNavigate();

    const onChange = (e) => {
        setForm({...form,
            [e.target.name] : e.target.value
        });
    }
    const onSubmit = async(e) => {
        e.preventDefault();
        setLoading(true);
        try{
            const res = await api.post("/auth/register",form);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", res.data.username || form.username);
            nav("/");
        } catch(err){
            alert(err?.response?.data || "Register failded");
        } finally{
            setLoading(false);
        }
    }
    
    return(
        <div className="auth-root">
            <motion.section
                initial={{opacity: 0,y:6}}
                animate={{opacity:1, y:0}}
                className="card auth-card"
            >
                <h2>Create your account</h2>
                <p className="small">Join Blog app - share your ideas.</p>
                <form className="auth-form" onSubmit={onSubmit}>
                    <label>FullName
                        <input 
                            name="fullname"
                            className="input"
                            value={form.fullname}
                            onChange={onChange}
                            required
                        />
                    </label>
                    <label>Username
                        <input 
                            name="username"
                            className="input"
                            value={form.username}
                            onChange={onChange}
                            required
                        />
                    </label>
                    <label>Email
                        <input 
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={onChange}
                            className="input"
                            required
                        />
                    </label>
                    <label>Password
                        <input 
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={onChange}
                            className="input"
                            required
                        />
                    </label>
                    <div className="row-between">
                        <button className="btn" disabled={loading}>
                                { loading ? "Creating..." : "Create account"}
                        </button>
                        <Link className="small" to="/login">Have an account?</Link>
                    </div>
                </form>
            </motion.section>
        </div>
    )
}