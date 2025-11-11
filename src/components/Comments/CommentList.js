import React, { useState } from "react";
import './CommentList.css';
import api from "../../api";

export default function CommentList({ postId, initial = [], onChange = () => {} }){
    const [comment,setComments] = useState(initial);
    const [text,setText] = useState("");
    const [loading,setLoading] = useState(false);

    const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await api.post(`/posts/${postId}/comments`, { content: text });
       setComments([res.data, ...comment]);
      setText("");
      onChange();
    } catch (err) {
      alert("Unable to post comment");
    } finally {
      setLoading(false);
    }
  };
    return(
       <div className="comment-root">
            <form onSubmit={submit} className="comment-form">
                <input
                    className="input"
                    placeholder="Write a comment..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <div style={{display:"flex", justifyContent:"flex-end",marginTop:8}}>
                    <button className="btn small-btn" disabled={loading}>{loading ? "Posting..." : "Comment"}</button>
                </div>
            </form>
            <div className="comments-list" aria-live="polite">
                {comment.map((c) => (

                    <div className="comment-item" key={c.id}>
                        <div className="comment-head">
                            <strong>{c.authorName}</strong>
                            <span className="small">
                                {new Date(c.createdAt).toLocaleString()}
                            </span>
                        </div>
                            <div className="small" >
                                {c.content}
                            </div>
                    </div>
                ))}
            </div>
       </div>
    )
}