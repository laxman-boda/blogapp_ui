import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api";
import "./PostDetails.css";
import { motion } from "framer-motion";
import { timeAgo } from "../../../utils/Format";
import CommentList from "../../Comments/CommentList";
import LikeButton from "../../UI/LikeButton";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchPost = async () => {
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not load post");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const toggleLike = async () => {
    try {
      await api.post(`/posts/${id}/like`);
      fetchPost();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="card">Loading...</div>;
  if (!post) return <div className="card">Post not found</div>;

  return (
    <motion.section
      className="card post-detail"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="post-detail-head">
        <h2>{post.title}</h2>
        <p className="small">{post.authorName} · {timeAgo(post.createdAt)}</p>
      </div>

      <div className="post-detail-content">
        <p>{post.content}</p>
      </div>

      <div className="post-detail-footer">
        <button onClick={toggleLike} className="btn ghost small-btn">
          <LikeButton liked={false} count={post.likedBy?.length || 0} />
        </button>
        <button onClick={() => navigate("/")} className="btn ghost small-btn">Back</button>
      </div>

      <h3 style={{ marginTop: "18px" }}>Comments</h3>
      <CommentList postId={id} initial={post.comments || []} onChange={fetchPost} />
    </motion.section>
  );
}
