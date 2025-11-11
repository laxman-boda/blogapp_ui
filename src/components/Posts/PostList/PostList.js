import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PostCard from "../PostCard/PostCard";
import './PostList.css';
import api from "../../../api";


export default function PostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);

     const fetch = async () => {
    try {
      const res = await api.get("/posts");
      setPosts(res.data);
    } catch(err) {
        console.log(err);
    //   alert("Failed to load posts");
    } finally {
      setLoading(false);
    }
  }
    useEffect(() => {
        fetch();
    }, [])
    return (
        <div className="container">
            <motion.section
                layout
                className="card hero"
            >
                <div className="hero-left">
                    <h1>Stories that glow</h1>
                    <p className="small">A modern blog frontend integrated with your Spring Boot backend. Create posts, comment and like — with delightful micro-interactions.</p>
                </div>
                <div className="hero-right">
                    <div className="hero-graphic" aria-hidden />
                </div>
            </motion.section>
            <div className="grid posts-grid">
                {loading ? <div className="card">Loading...</div> : posts.length === 0 ? <div className="card">No posts yet — create the first one.</div> :
                    posts.map(p => <PostCard post={p} key={p.id} onDelete={() => fetch()} />)}
            </div>
        </div>
    )
}