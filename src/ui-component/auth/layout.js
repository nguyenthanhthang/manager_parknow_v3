import PropTypes from "prop-types";
// import NextLink from 'next/link';
import { Box, Typography, Grid, Stack } from "@mui/material";
import image from "../../assets/images/3.1.png";
import { useTheme } from "@mui/material/styles";

import "./layout.scss";

// TODO: Change subtitle text

export const Layout = (props) => {
  const theme = useTheme();
  const { children } = props;

  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        flex: "1 1 auto",
        height: "100%",
      }}
    >
      <Grid container>
        <Grid
          item
          xs={12}
          lg={6}
          sx={{
            backgroundColor: "background.paper",
            justifyContent: "center",
          }}
        >
          <Stack>{children}</Stack>
        </Grid>
        <Grid
          item
          xs={12}
          lg={6}
          sx={{
            alignItems: "center",
            background:
              "radial-gradient(50% 50% at 50% 50%, #122647 0%, #090E23 100%)",
            color: "white",
            display: "flex",
            justifyContent: "center",
            "& img": {
              maxWidth: "100%",
            },
          }}
        >
          <Box sx={{ p: 3 }}>
            <Typography
              align="center"
              color="inherit"
              sx={{
                fontSize: "24px",
                lineHeight: "32px",
                mb: 1,
              }}
              variant="h1"
            >
              CHÀO MỪNG ĐẾN VỚI{" "}
              <Box component="a" sx={{ color: "#15B79E" }} target="_blank">
                PARKNOW
              </Box>
            </Typography>
            <Typography
              align="center"
              sx={{ mb: 3 }}
              color={theme.palette.secondary.light}
              variant="subtitle1"
            >
              Ứng dụng đặt bãi gửi xe uy tín, chất lượng
            </Typography>
            <img alt="" src={image} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

Layout.prototypes = {
  children: PropTypes.node,
};
