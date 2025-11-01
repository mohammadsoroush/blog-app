import { Link, useNavigate } from "react-router-dom";
import useStore from "../../store";
import { useEffect, useState } from "react";
import {
  isUserAuthenticated,
  clearAllAuthData,
} from "../../utils/helpers/authValidation";
import { getUserInfo } from "../../utils/api/user/getUserInfo";
import { useQuery } from "@tanstack/react-query";

import * as React from "react";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const Dashboard = () => {
  const { accessToken, clearTokens } = useStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const validateAuth = () => {
      try {
        setIsLoading(true);

        const isValidAuth = isUserAuthenticated();

        if (!isValidAuth) {
          console.log("User authentication is invalid, redirecting to login");
          clearTokens();
          clearAllAuthData();
          navigate("/login");
          return;
        }

        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error validating authentication:", error);
        clearTokens();
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    validateAuth();
  }, [accessToken, navigate, clearTokens]);

  const {
    data: userInfo,
    isLoading: isUserInfoLoading,
    error: userInfoError,
  } = useQuery({
    queryKey: ["userInfo"],
    queryFn: getUserInfo,
    enabled: isAuthenticated,
  });

  console.log("userInfo:", userInfo);

  const handleLogout = () => {
    clearTokens();
    clearAllAuthData();
  };

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>در حال بررسی احراز هویت...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div>
        <Link to="/login">
          فقط کاربران وارد شده می‌توانند به این صفحه دسترسی داشته باشند
        </Link>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center">
      <List
        sx={{
          width: "100%",

          bgcolor: "background.paper",
        }}
      >
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Remy Sharp" src={userInfo?.data?.Avatar} />
          </ListItemAvatar>
          <ListItemText
            primary={userInfo?.data?.email}
            secondary={
              <React.Fragment>
                <Typography
                  component="span"
                  variant="h6"
                  sx={{ color: "text.primary", display: "inline" }}
                >
                  Ali Connors
                </Typography>
                {" — I'll be in your neighborhood doing errands this…"}
              </React.Fragment>
            }
          />
        </ListItem>
      </List>
      <Button
variant="outlined"
onClick={handleLogout}
        className=" whitespace-nowrap"
      >
        log out
      </Button>
    </div>
  );
};

export default Dashboard;
