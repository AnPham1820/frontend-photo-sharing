import {
  Typography,
  Button,
  Box,
  Tabs,
  Tab,
  Paper,
  Divider,
} from "@mui/material";
import { useForm } from "react-hook-form";
import fetchModel from "../../lib/fetchModelData";
import { useState } from "react";

export default function LoginRegister({ setUser }) {
  const [tabValue, setTabValue] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onLogin = async (data) => {
    try {
      const result = await fetchModel.post("/api/admin/login", {
        login_name: data.login_name,
        password: data.password,
      });

      alert(result.data.message);
      setUser(result.data.user);
      localStorage.setItem("token", result.data.token);
    } catch (error) {
      console.error(error);
      if (error.response) {
        alert(error.response.data.message);
      }
    }
  };

  const onRegister = async (data) => {
    if (data.password !== data.confirm_password) {
      alert("Passwords do not match.");
      return;
    } 
    try {
      const response = await fetchModel.post("/api/admin/user", {
        login_name: data.login_name,
        password: data.password,
        first_name: data.first_name,
        last_name: data.last_name,
        location: data.location,
        occupation: data.occupation,
        description: data.description,
      });

      alert(response.data.message);
      setTabValue(0);
    } catch (error) {
      console.error(error);
      if (error.response) {
        alert(error.response.data.message);
      }
    }
  };

  return (
    <div>
      <Box
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          width: "100%",
        }}
      >
        <Paper
          elevation={6}
          style={{
            width: "450px",
            padding: "40px 32px",
          }}
        >
          <Typography variant="h4" gutterBottom>
            <b>Photo Sharing App</b>
          </Typography>
          <Typography
            variant="body2"
            gutterBottom
            style={{ color: "#666", textAlign: "center" }}
          >
            Welcome! Please login or create an account.
          </Typography>

          <Tabs
            variant="fullWidth"
            value={tabValue}
            onChange={(e, newVal) => {
              setTabValue(newVal);
            }}
          >
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>

          <Divider sx={{ mb: 2 }} />
          {tabValue == 0 && (
            <form onSubmit={handleSubmit(onLogin)}>
              <label>
                Login Name
                <br />
                <input
                  type="text"
                  placeholder="Login Name"
                  {...register("login_name", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Password
                <br />
                <input
                  type="password"
                  placeholder="Password"
                  {...register("password", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <div style={{ textAlign: "center" }}>
                <Button id="login-submit-btn" type="submit" variant="contained">
                  Login
                </Button>
              </div>
            </form>
          )}

          {tabValue == 1 && (
            <form onSubmit={handleSubmit(onRegister)}>
              <label>
                Login Name*
                <br />
                <input
                  type="text"
                  placeholder="Login Name"
                  {...register("login_name", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Password*
                <br />
                <input
                  type="password"
                  placeholder="Password"
                  {...register("password", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Confirm Password*
                <br />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  {...register("confirm_password", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                First Name*
                <br />
                <input
                  type="text"
                  placeholder="First Name"
                  {...register("first_name", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Last Name*
                <br />
                <input
                  type="text"
                  placeholder="Last Name"
                  {...register("last_name", { required: true })}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Location
                <br />
                <input
                  type="text"
                  placeholder="Location"
                  {...register("location")}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Occupation
                <br />
                <input
                  type="text"
                  placeholder="Occupation"
                  {...register("occupation")}
                  style={{
                    width: "100%",
                    height: "30px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <label>
                Description
                <br />
                <textarea
                  placeholder="Description"
                  {...register("description")}
                  style={{
                    width: "100%",
                    height: "50px",
                    marginTop: "5px",
                  }}
                />
              </label>
              <br />
              <br />
              <div style={{ textAlign: "center" }}>
                <Button id="login-submit-btn" type="submit" variant="contained">
                  Register
                </Button>
              </div>
            </form>
          )}
        </Paper>
      </Box>
    </div>
  );
}
