import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import useStore from "../../store";
import StoreIcon from "@mui/icons-material/Store";
import { Link } from "react-router-dom";
export const Header = () => {
  const { accessToken } = useStore();
  return (
    <header className="flex justify-between items-center bg-slate-500 p-4">
      <Typography component="p">
        react e commerce <StoreIcon />
      </Typography>
      <Button variant="contained">
        <Link to={accessToken !== null && accessToken !== undefined ? "/dashboard" : "/login"}>
          {accessToken !== null && accessToken !== undefined
            ? "Dashboard"
            : "Login/Signup"}
        </Link>
      </Button>
    </header>
  );
};
