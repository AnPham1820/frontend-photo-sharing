import React, { useEffect, useState } from "react";

import { Typography } from "@mui/material";
import Button from "@mui/material/Button";

import "./styles.css";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    try {
      setLoading(true);
      async function fetchUser() {
        const data = await fetchModel.get(`api/user/${userId}`);
        setUser(data.data);
      }
      fetchUser();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div
      style={{
        padding: "20px",
        margin: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        borderRadius: "8px",
        width: "1000px",
      }}
    >
      <Typography variant="h4" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <b>Location:</b> {user.location}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <b>Occupation:</b> {user.occupation}
      </Typography>
      <Typography variant="body1" gutterBottom>
        <b>Description:</b> {user.description}
      </Typography>

      <br />
      <Button
        variant="contained"
        color="primary"
        component={Link}
        to={`/photos/${user._id}`}
      >
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;
