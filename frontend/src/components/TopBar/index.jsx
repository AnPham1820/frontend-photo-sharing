import React, { useEffect, useState } from "react";
import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

import "./styles.css";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import UploadPhoto from "../UploadPhoto";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar({ userAdmin, onLogout }) {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  const location = useLocation();
  const pathName = location.pathname;
  const paths = pathName.split("/");

  useEffect(() => {
    async function fetchUser() {
      if (paths.length > 2) {
        const userId = paths[2];
        try {
          const data = await fetchModel.get(`/api/user/${userId}`);
          setUser(data.data);
        } catch (error) {
          console.error(error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }

    fetchUser();
  }, [pathName]);

  let rightSideText = "";

  if (user && userAdmin) {
    if (paths[1] === "users") {
      rightSideText = `${user.first_name} ${user.last_name}`;
    } else {
      rightSideText = `Photos of ${user.first_name} ${user.last_name}`;
    }
  }

  return (
    <>
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Typography variant="h5" color="inherit" sx={{ flexGrow: 1 }}>
            Phạm Thanh An - B23DCCE004
          </Typography>

          {userAdmin ? (
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Typography variant="h5" color="inherit">
                Hi {userAdmin.first_name}
              </Typography>
              <Typography variant="h5" color="inherit">
                {rightSideText}
              </Typography>
              <Button
                variant="outlined"
                color="inherit"
                onClick={(e) => setOpen(true)}
              >
                Add Photo
              </Button>
              <Button variant="outlined" color="inherit" onClick={onLogout}>
                Logout
              </Button>
            </div>
          ) : (
            <Typography variant="h6" color="inherit">
              Please{" "}
              <NavLink
                to="/login"
                style={{ textDecoration: "none", color: "white" }}
              >
                Login
              </NavLink>
            </Typography>
          )}
        </Toolbar>
      </AppBar>
      <UploadPhoto open={open} setOpen={setOpen} userAdmin={userAdmin} />
    </>
  );
}

export default TopBar;
