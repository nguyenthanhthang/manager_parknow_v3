import PropTypes from "prop-types";

// material-ui
import { useTheme } from "@mui/material/styles";
import { Avatar, Box, ButtonBase } from "@mui/material";

// project imports
import LogoSection from "../LogoSection";
// import SearchSection from "./SearchSection";
import ProfileSection from "./ProfileSection";
import NotificationSection from "./NotificationSection";

// assets
import { IconMenu2 } from "@tabler/icons";

// ==============================|| MAIN NAVBAR / HEADER ||============================== //

const Header = ({ handleLeftDrawerToggle }) => {
  const theme = useTheme();

  return (
    <>
      {/* logo & toggler button */}
      <Box
        sx={{
          width: 260,
          display: "flex",
          alignItems: "center",
          marginTop: "-4px",
          marginLeft: "-24px",
          height: "64px",
          overflow: "hidden",
          [theme.breakpoints.down("md")]: {
            width: "auto",
          },
          background: "linear-gradient(90deg, #4A90E2 0%, #6B7280 100%)",
        }}
      >
        <Box
          component="span"
          sx={{
            display: { xs: "none", md: "flex" },
            flexGrow: 1,
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <LogoSection />
        </Box>
        <ButtonBase
          sx={{ borderRadius: "12px", overflow: "hidden", padding: "10px" }}
        >
          <Avatar
            variant="rounded"
            sx={{
              ...theme.typography.commonAvatar,
              ...theme.typography.mediumAvatar,
              transition: "all .2s ease-in-out",
              background: "rgba(255, 255, 255, 0.1)",
              color: theme.palette.primary.light,
              "&:hover": {
                background: "rgba(255, 255, 255, 0.2)",
                color: theme.palette.secondary.light,
              },
            }}
            onClick={handleLeftDrawerToggle}
            color="inherit"
          >
            <IconMenu2 stroke={2.2} size="2.0rem" />
          </Avatar>
        </ButtonBase>
      </Box>

      {/* header search */}
      {/* <SearchSection /> */}
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ flexGrow: 1 }} />

      {/* notification & profile */}
      <NotificationSection />
      <ProfileSection />
    </>
  );
};

Header.propTypes = {
  handleLeftDrawerToggle: PropTypes.func,
};

export default Header;
