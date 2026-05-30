import React, { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos({ userAdmin }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState({});
  async function fetchPhotos() {
    const data = await fetchModel.get(`api/photo/photosofuser/${userId}`);
    setPhotos(data.data);
  }
  async function fetchUser() {
    const data = await fetchModel.get(`api/user/${userId}`);
    setUser(data.data);
  }
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        await fetchPhotos();
        await fetchUser();
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [userId]);

  const onSubmit = async (photoId) => {
    console.log(photoId);
    try {
      await fetchModel.post(`api/comments/commentsofphoto/${photoId}`, {
        comment: comments[photoId],
        user_id: userAdmin._id,
      });

      setComments({
        ...comments,
        [photoId]: "",
      });

      await fetchPhotos();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        <strong>
          Photos of {user.first_name} {user.last_name}
        </strong>
      </Typography>
      {photos.map((photo) => (
        <div
          key={photo._id}
          style={{
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px",
            width: "1000px",
            height: "400px",
            overflow: "auto",
          }}
        >
          <div className="photo-container">
            <img
              src={`http://localhost:8080/images/${photo.file_name}`}
              alt={photo.file_name}
              style={{
                width: "auto",
                height: "250px",
                display: "block",
                borderRadius: "5px",
              }}
            />
          </div>
          <Typography variant="caption" color="textSecondary" gutterBottom>
            Date posted: {new Date(photo.date_time).toLocaleDateString()}
          </Typography>
          <br />
          <div style={{ width: "100%" }}>
            <Typography>
              <b>Comments:</b>
            </Typography>
            <form
              style={{ marginBottom: "10px" }}
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit(photo._id);
              }}
            >
              <input
                type="text"
                placeholder="Comment..."
                value={comments[photo._id] || ""}
                onChange={(e) =>
                  setComments({ ...comments, [photo._id]: e.target.value })
                }
                style={{
                  width: "87%",
                  height: "31px",
                  borderTop: "none",
                  borderLeft: "none",
                  borderRight: "none",
                  borderRadius: "4px",
                }}
              />
              <Button
                variant="outlined"
                type="submit"
                sx={{ borderColor: "gray", color: "black", marginLeft: "17px" }}
              >
                Comment
              </Button>
            </form>
            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((comment) => (
                <div
                  key={comment?._id}
                  style={{
                    marginBottom: "10px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    padding: "10px",
                    borderRadius: "8px",
                  }}
                >
                  <Typography>
                    <Link to={`/users/${comment?.user?._id}`}>
                      <strong>
                        {comment?.user?.first_name} {comment?.user?.last_name}
                      </strong>
                    </Link>{" "}
                    <span style={{ color: "gray" }}>
                      {comment?.date_time
                        ? new Date(comment.date_time).toLocaleString()
                        : ""}
                    </span>
                  </Typography>
                  <Typography
                    variant="body1"
                    style={{
                      marginLeft: "10px",
                      marginTop: "5px",
                    }}
                  >
                    {comment?.comment}
                  </Typography>
                </div>
              ))
            ) : (
              <Typography variant="body2" color="textSecondary">
                Chưa có bình luận nào.
              </Typography>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
