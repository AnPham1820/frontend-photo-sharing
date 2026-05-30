import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function PhotoDetail() {
  const { photoId } = useParams();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPhoto() {
      try {
        setLoading(true);
        const data = await fetchModel.get(`api/photo/${photoId}`);
        setPhoto(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPhoto();
  }, [photoId]);

  if (loading) return <Typography>Loading...</Typography>;
  if (!photo) return <Typography>Photo not found.</Typography>;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        <strong>Photo Detail</strong>
      </Typography>
      <div className="photo-detail">
        <img
          src={`http://localhost:8080/images/${photo.file_name}`}
          alt={photo.file_name}
          className="photo-full"
        />

        <Typography variant="caption" color="textSecondary">
          Date posted: {photo.date_time ? new Date(photo.date_time).toLocaleDateString() : ""}
        </Typography>

        <div style={{ marginTop: 12 }}>
          <Typography variant="h6">Comments</Typography>
          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((comment) => (
              <div key={comment._id} className="photo-comment-item">
                <Typography>
                  <Link to={`/users/${comment.user._id}`}>
                    <strong>
                      {comment.user.first_name} {comment.user.last_name}
                    </strong>
                  </Link>{" "}
                  <span style={{ color: "gray" }}>
                    {comment.date_time ? new Date(comment.date_time).toLocaleString() : ""}
                  </span>
                </Typography>
                <Typography style={{ marginLeft: 10 }}>{comment.comment}</Typography>
              </div>
            ))
          ) : (
            <Typography variant="body2">No comments.</Typography>
          )}
        </div>
      </div>
    </div>
  );
}

export default PhotoDetail;
