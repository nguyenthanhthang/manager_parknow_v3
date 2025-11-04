import { useEffect, useState, useCallback } from "react";

// material-ui
import { Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";

// project imports
// import EarningCard from "./EarningCard";
// import PopularCard from "./PopularCard";
// import TotalOrderLineChartCard from "./TotalOrderLineChartCard";
// import TotalIncomeDarkCard from "./TotalIncomeDarkCard";
// import TotalIncomeLightCard from "./TotalIncomeLightCard";
// import TotalGrowthBarChart from "./TotalGrowthBarChart";
import { gridSpacing } from "store/constant";
import AppWidgetSummary from "ui-component/charts/AppWidgetSummary";
import PieDoneCancel from "ui-component/charts/PieDoneCancel";
import LineChart from "ui-component/charts/LineChart";
import Loading from "ui-component/back-drop/Loading";
import { API_BASE_URL } from "utils/apiConfig";

// ==============================|| DEFAULT DASHBOARD ||============================== //

const Dashboard = () => {
  const theme = useTheme();

  const [doneCancelData, setDoneCancelData] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [staticCard, setStaticCard] = useState(null);
  const [isLoading, setLoading] = useState(true);

  const apiUrl = API_BASE_URL;
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);
  const token = localStorage.getItem("token");

  const fetchData = useCallback(async () => {
    // Check if token exists before making requests
    if (!token) {
      console.error("[Dashboard DEBUG] Token not found. Please login again.");
      setLoading(false);
      return;
    }

    // Debug token
    console.log("[Dashboard DEBUG] Token Info:", {
      tokenExists: !!token,
      tokenLength: token?.length,
      tokenParts: token?.split(".").length,
      isValidFormat: token?.split(".").length === 3,
      authHeader: `Bearer ${token}`.substring(0, 30) + "...",
    });

    setLoading(true);

    // Try Bearer (capital B) - OAuth2 standard format
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    try {
      const responseDoneCancel = await fetch(
        `${apiUrl}/chart/pie/done-cancel-booking?managerId=${userData._id}`,
        requestOptions
      );

      console.log("[Dashboard DEBUG] DoneCancel Response:", {
        status: responseDoneCancel.status,
        ok: responseDoneCancel.ok,
      });
      if (responseDoneCancel.ok) {
        const dataDoneCancel = await responseDoneCancel.json();
        if (dataDoneCancel?.data) {
          setDoneCancelData(dataDoneCancel.data);
        }
      } else {
        if (responseDoneCancel.status === 401) {
          console.error(
            "Unauthorized: Access is Denied due invalid credential."
          );
        } else {
          console.error(
            `Chart API error: ${responseDoneCancel.status} ${responseDoneCancel.statusText}`
          );
        }
      }
    } catch (error) {
      console.error("Error fetching done-cancel data:", error);
    }

    try {
      const responseStatic = await fetch(
        `${apiUrl}/chart/card/statistic-card?managerId=${userData._id}`,
        requestOptions
      );
      if (responseStatic.ok) {
        const dataStatic = await responseStatic.json();
        if (dataStatic?.data) {
          setStaticCard(dataStatic.data);
        }
      } else {
        if (responseStatic.status === 401) {
          console.error(
            "Unauthorized: Access is Denied due invalid credential."
          );
        } else {
          console.error(
            `Statistic card API error: ${responseStatic.status} ${responseStatic.statusText}`
          );
        }
      }
    } catch (error) {
      console.error("Error fetching statistic card:", error);
    }

    try {
      const responseRevenue = await fetch(
        `${apiUrl}/chart/line/month-or-week-revenue?managerId=${userData._id}&month=1`,
        requestOptions
      );
      if (responseRevenue.ok) {
        const dataRevenue = await responseRevenue.json();
        if (dataRevenue?.data) {
          setRevenueData(dataRevenue.data || []);
        }
      } else {
        if (responseRevenue.status === 401) {
          console.error(
            "Unauthorized: Access is Denied due invalid credential."
          );
        } else {
          console.error(
            `Revenue API error: ${responseRevenue.status} ${responseRevenue.statusText}`
          );
        }
      }
    } catch (error) {
      console.error("Error fetching revenue data:", error);
    }
    setLoading(false);
  }, [apiUrl, token, userData._id]);

  useEffect(() => {
    // Add small delay to ensure token is saved after login
    if (!token) {
      // If no token, wait a bit and check again (might be saving after redirect)
      const checkToken = setTimeout(() => {
        const currentToken = localStorage.getItem("token");
        if (currentToken) {
          // Token is now available, refetch
          fetchData();
        }
      }, 500);
      return () => clearTimeout(checkToken);
    }
    fetchData();
  }, [fetchData, token]);

  if (isLoading) {
    return <Loading loading={isLoading} />;
  }

  return (
    <Grid container spacing={gridSpacing} marginTop={1}>
      <Grid item xs={12} sm={6} md={3}>
        <AppWidgetSummary
          title="Tổng đơn đặt"
          total={staticCard?.numberOfOrders ?? 0}
          icon={"mdi:printer-point-of-sale-plus"}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <AppWidgetSummary
          title="Tổng doanh thu"
          total={staticCard?.totalOfRevenue ?? 0}
          color="info"
          icon={"raphael:dollar"}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <AppWidgetSummary
          title="Số đơn trong ngày"
          total={staticCard?.numberOfOrdersInCurrentDay ?? 0}
          color="warning"
          icon={"ant-design:windows-filled"}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <AppWidgetSummary
          title="Số đơn đang chờ"
          total={staticCard?.waitingOrder ?? 0}
          color="error"
          icon={"game-icons:time-trap"}
        />
      </Grid>

      {revenueData && revenueData.length > 0 && (
        <Grid item xs={12} md={6} lg={8}>
          <LineChart
            title="Doanh thu"
            subheader="Theo ngày trong tháng"
            chartData={revenueData}
          />
        </Grid>
      )}

      {doneCancelData && (
        <Grid item xs={12} md={6} lg={4}>
          <PieDoneCancel
            title="Đơn hủy và thành công"
            chartData={[
              {
                label: "Đơn thành công",
                value: doneCancelData?.numberOfDoneBooking ?? 0,
              },
              {
                label: "Đơn hủy",
                value: doneCancelData?.numberOfCancelBooking ?? 0,
              },
            ]}
            chartColors={[theme.palette.primary.main, theme.palette.error.main]}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default Dashboard;
