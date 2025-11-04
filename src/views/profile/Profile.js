import * as React from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useState, useEffect } from "react";
import { Grid, useMediaQuery } from "@mui/material";
import * as signalR from "@microsoft/signalr";
import Personal from "ui-component/profile/personal/Personal";
import "./Profile.scss";
import Business from "ui-component/profile/business/Business";
import Loading from "ui-component/back-drop/Loading";
import { API_BASE_URL, SIGNALR_URL } from "utils/apiConfig";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

export default function Profile() {
  const theme = useTheme();
  const matchDownSM = useMediaQuery(theme.breakpoints.down("md"));
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const apiUrl = API_BASE_URL;
  const signalRUrl = SIGNALR_URL;
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);

  const [value, setValue] = useState(0);

  useEffect(() => {
    // Check if token exists
    if (!token) {
      console.error("Token not found. Please login again.");
      setLoading(false);
      return;
    }

    // Try Bearer (capital B) - OAuth2 standard format
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    // Debug token before making request
    console.log("[Profile DEBUG] Making request with:", {
      url: `${apiUrl}/business-profile/business-profile/${userData._id}`,
      tokenExists: !!token,
      tokenLength: token?.length,
      authHeader: requestOptions.headers.Authorization?.substring(0, 30) + "...",
    });

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${apiUrl}/business-profile/business-profile/${userData._id}`,
          requestOptions
        );
        
        console.log("[Profile DEBUG] Response:", {
          status: response.status,
          statusText: response.statusText,
          ok: response.ok,
          headers: Object.fromEntries(response.headers.entries()),
        });

        // Check if response is ok before parsing JSON
        if (response.ok) {
          const data = await response.json();
          if (data?.data) {
            setData(data.data);
          }
        } else {
          // Handle different error status codes
          if (response.status === 401) {
            const errorData = await response.json().catch(() => ({}));
            console.error("Unauthorized: Access is Denied due invalid credential.", errorData);
            // Optionally redirect to login or show error message
            // You might want to clear localStorage and redirect to login
            // localStorage.clear();
            // window.location.href = "/login";
          } else {
            console.error(`API error: ${response.status} ${response.statusText}`);
          }
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${signalRUrl}`)
      .build();

    connection
      .start()
      .then(() => console.log("Connection started!"))
      .catch((err) => console.error("Error: ", err));

    connection.on("LoadBusinessProfileInAdmin", () => {
      fetchData();
    });

    fetchData();

    return () => {
      connection.stop();
    };
  }, [apiUrl, signalRUrl, token, userData._id]);

  if (loading) {
    return <Loading loading={loading} />;
  }

  const handleChange = (event, newValue) => {
    event.preventDefault();
    setValue(newValue);
  };

  return (
    <Grid
      container
      direction="row"
      sx={{
        backgroundColor: "background.paper",
        borderRadius: "10px",
        height: "70%",
      }}
    >
      <Typography
        color={theme.palette.secondary.main}
        gutterBottom
        variant={matchDownSM ? "h3" : "h2"}
        sx={{ padding: "1%" }}
      >
        Hồ sơ doanh nghiệp
      </Typography>
      <Box
        sx={{
          bgcolor: "background.paper",
          width: "100%",
          height: "100%",
          borderRadius: "10px",
        }}
      >
        <AppBar
          position="static"
          sx={{
            borderRadius: "10px",
            backgroundColor: "background.paper",
            boxShadow: "none",
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="secondary"
            variant="fullWidth"
            aria-label="full width tabs example"
            sx={{
              color: "#00000",
              backgroundColor: "#ffff",
              fontSize: "20px",
              borderRadius: "10px",
            }}
            allowScrollButtonsMobile
          >
            <Tab
              label="Cá nhân"
              {...a11yProps(0)}
              // sx={{ borderRight: "1px solid grey" }}
            />
            <Tab label="Doanh nghiệp" {...a11yProps(1)} />
          </Tabs>
        </AppBar>
        <Box sx={{ width: "100%", mt: 2 }}>
          <TabPanel value={value} index={0} dir={theme.direction}>
            <Personal data={data} />
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <Business data={data} />
          </TabPanel>
        </Box>
      </Box>
    </Grid>
  );
}
