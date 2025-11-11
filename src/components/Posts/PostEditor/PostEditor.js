import React, { useState } from "react";
import { motion } from "framer-motion";
import "./PostEditor.css";
import { useNavigate } from "react-router-dom";
import api from "../../../api";

export default function PostEditor(){
    const[title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [tags,setTags] = useState("")
    const [loading,setLoading] = useState(false);
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try{
            await api.post("/posts",{ title, content, tags: tags ? tags.split(",").map(t=>t.trim()) : [] });
            nav("/")
        }catch (err){
            console.error(err);
            alert("Unable to create post")
        }finally{
            setLoading(false)
        }
    }
    return(
       <motion.section
        initial={{opacity: 0, x: 8}}
        animate={{opacity: 1, x:0}}
        className="card"
       >
        <h3>Create Posts</h3>
        <form className="post-editor" onSubmit={submit}>
            <input
                className="input"
                placeholder="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                rows="8"
                className="input"
                placeholder="Write something..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            />
            <input
                className="input"
                placeholder="tags (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
            />
            <div style={{display:"flex",justifyContent:"flex-end",gap:"10px"}}> 
                <button className="btn ghost" type="button" onClick={() => { setTitle(""); setContent(""); setTags("")}}>Reset</button>
                <button className="btn" disabled={loading}>{loading ? "Creating...":"Publish"}</button>
            </div>
        </form>
       </motion.section>
    )
}