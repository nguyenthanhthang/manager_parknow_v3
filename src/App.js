import { useSelector } from "react-redux";
import { forwardRef } from "react";

import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Snackbar, StyledEngineProvider } from "@mui/material";
import MuiAlert from "@mui/material/Alert";
// routing
import Routes from "routes";

// defaultTheme
import themes from "themes";

// project imports
import NavigationScroll from "layout/NavigationScroll";
import { useEffect, useState } from "react";
import { getMessagingToken, onMessageListener } from "utils/config";
// import StepContext from "context/StepContext";

// ==============================|| APP ||============================== //
const Alert = forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} variant="filled" ref={ref} {...props} />;
});

const App = () => {
  const customization = useSelector((state) => state.customization);
  const [notification, setNotification] = useState({ title: "", body: "" });
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    // Get messaging token
    getMessagingToken().catch((err) => {
      // Silently handle permission errors
      if (err?.code !== "messaging/permission-blocked" && 
          err?.code !== "messaging/permission-default") {
        console.log("Firebase messaging error:", err);
      }
    });

    // Set up message listener - this is an event listener callback
    // It will trigger whenever a message is received
    const unsubscribe = onMessageListener((payload) => {
      if (payload && payload.notification) {
        setNotification({
          title: payload.notification.title || "",
          body: payload.notification.body || "",
        });
      }
    });

    // Cleanup function
    return () => {
      if (unsubscribe && typeof unsubscribe === "function") {
        unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    // Only open snackbar if notification has content
    if (notification.title || notification.body) {
      setSnackbarOpen(true);
    }
  }, [notification]);

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
    // Reset notification after closing
    setNotification({ title: "", body: "" });
  };

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={themes(customization)}>
        <CssBaseline />
        <NavigationScroll>
          <Routes />
        </NavigationScroll>
        {(notification.title || notification.body) && (
          <Snackbar
            open={snackbarOpen}
            autoHideDuration={6000}
            onClose={handleSnackbarClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Alert onClose={handleSnackbarClose} severity="info">
              {notification.title && <div>{notification.title}</div>}
              {notification.body && <div>{notification.body}</div>}
            </Alert>
          </Snackbar>
        )}
      </ThemeProvider>
    </StyledEngineProvider>
  );
};

export default App;
