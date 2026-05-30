import "./App.css";

import React from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import UserComments from "./components/UserComments";
import PhotoDetail from "./components/PhotoDetail";
import LoginRegister from "./components/LoginRegister";
import { useState } from "react";
import { useEffect } from "react";
import fetchModel from "./lib/fetchModelData";

const App = (props) => {
  const [user, setUser] = useState(null);

  const onLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (token) {
          const response = await fetchModel.get("/api/admin/login", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          setUser(response.data);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error(error);

        localStorage.removeItem("token");
      }
    };

    fetchUser();
  }, []);

  return (
    <Router>
      <div>
        <Grid container spacing={2} style={{
          display: "flex",
          justifyContent: "center",
          height: "100vh",
        }}>
          <Grid item xs={12}>
            <TopBar userAdmin={user} onLogout={onLogout} />
          </Grid>
          {user ? (
            <>
              <div className="main-topbar-buffer" />
              <Grid item sm={3}>
                <Paper className="main-grid-item">
                  <UserList />
                </Paper>
              </Grid>
              <Grid item sm={9}>
                <Paper className="main-grid-item">
                  <Routes>
                    <Route path="/users/:userId" element={<UserDetail />} />
                    <Route path="/photos/:userId" element={<UserPhotos userAdmin={user}/>} />
                    <Route
                      path="/users/:userId/comments"
                      element={<UserComments />}
                    />
                    <Route path="/photo/:photoId" element={<PhotoDetail />} />
                  </Routes>
                </Paper>
              </Grid>
            </>
          ) : (
            <div style={{padding: "30px", marginTop: "60px"}}>
              <Routes>
                <Route path="*" element={<LoginRegister setUser={setUser} />} />
              </Routes>
            </div>
          )}
        </Grid>
      </div>
    </Router>
  );
};

export default App;
