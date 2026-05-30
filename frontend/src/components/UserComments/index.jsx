import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserComments() {
  const { userId } = useParams();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchComments() {
      try {
        setLoading(true);
        const data = await fetchModel.get(`api/comments/ofuser/${userId}`);
        setComments(data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchComments();
  }, [userId]);

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        <strong>Comments by user</strong>
      </Typography>

      {comments.length === 0 && (
        <Typography variant="body2">Người dùng chưa viết bình luận nào.</Typography>
      )}

      {comments.map((c) => (
        <div key={c.comment_id} className="user-comment-item">
          <Link to={`/photo/${c.photo_id}`} className="thumb-link">
            <img
              src={`http://localhost:8080/images/${c.file_name}`}
              alt={c.file_name}
              className="comment-thumb"
            />
          </Link>
          <div className="comment-body">
            <Link to={`/photo/${c.photo_id}`} className="comment-link">
              <Typography variant="body1">{c.comment}</Typography>
            </Link>
            <Typography variant="caption" color="textSecondary">
              {c.date_time ? new Date(c.date_time).toLocaleString() : ""}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserComments;
