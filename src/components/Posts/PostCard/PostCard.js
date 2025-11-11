import React from "react";
import { motion } from "framer-motion";
import './PostCard.css';
import LikeButton from "../../UI/LikeButton";
import api from "../../../api";
import {timeAgo} from '../../../utils/Format'

export default function PostCard({ post, onDelete = ()=>{} }){
    console.log("----post----",post)
    
    const handleDelete = async() => {
        if(!window.confirm("delete this post?")) return;
        try{
            await api.delete(`/posts/${post.id}`)
            onDelete();
        }catch(err){
            alert("Could not delete");
            console.error(err);
        }
    }
const toggleLike = async () => {
    try {
        await api.post(`/posts/${post.id}/like`);
        onDelete();
    }catch(err){
        console.error(err);
    }
}
    return(
        <motion.article
            layout
            whileHover={{y:-4}}
            className="card post-card"
        >
            <div className="post-head">
                <div>
                    <div className="post-title">{post.title}</div>
                    <div className="small">{post.authorName}  ·  {timeAgo(post.createdAt)}</div>
                </div>
                <div className="posts-actions">
                    <button onClick={toggleLike} className="btn ghost small-btn">
                        <LikeButton liked={post.likedBy?.includes(localStorage.getItem("username"))} count={post.likedBy?.length || 0}/>
                    </button>
                    {localStorage.getItem("username") === post.authorName && <button onClick={handleDelete} className="btn ghost small-btn">Delete</button>}
                </div>
            </div>
            <div className="post-body">
                <p>{post.content?.slice(0,260)}{post.content?.length > 260 ? "_" : ""}</p>
            </div>
            <div className="post-footer">
                <div className="small">{(post.comments || []).length} comments</div>
            </div>
           <a href={`/posts/${post.id}`} className="small">Read</a>
        </motion.article>
    )
}