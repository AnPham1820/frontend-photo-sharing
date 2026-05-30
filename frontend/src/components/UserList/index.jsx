import React, { useEffect, useState } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import "./styles.css";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [counts, setCounts] = useState({});

  useEffect(()=>{
    async function fetchUsers() {
      const data = await fetchModel.get("api/user/list");
      setUsers(data.data);
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    async function fetchCounts() {
      const entries = await Promise.all(
        users.map(async (u) => {
            try {
            const photosRes = await fetchModel.get(`api/photo/countphotosofuser/${u._id}`);
            const photoCount = (photosRes.data && photosRes.data[0] && photosRes.data[0].count_photos) || 0;

            const commentsRes = await fetchModel.get(`api/comments/countbyuser/${u._id}`);
            const commentCount = (commentsRes.data && commentsRes.data[0] && commentsRes.data[0].count_comments) || 0;

            return [u._id, { photos: photoCount, comments: commentCount }];
          } catch (err) {
            return [u._id, { photos: 0, comments: 0 }];
          }
        })
      );

      const map = Object.fromEntries(entries);
      setCounts(map);
    }

    if (users && users.length > 0) fetchCounts();
  }, [users]);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        <strong>Users List</strong>
      </Typography>
      <List component="nav">
        {users.map((user) => (
          <div key={user._id}>
            <ListItem>
              <Link to={`/users/${user._id}`} className="user-link">
                <ListItemText primary={`${user.first_name} ${user.last_name}`} />
              </Link>

              <div className="badge-container">
                <span className="badge badge-green">{counts[user._id]?.photos ?? "0"}</span>
                <Link to={`/users/${user._id}/comments`} className="badge-link">
                  <span className="badge badge-red">{counts[user._id]?.comments ?? "0"}</span>
                </Link>
              </div>
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </div>
  );
}

export default UserList;
