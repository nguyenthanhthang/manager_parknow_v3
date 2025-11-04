import PropTypes from "prop-types";
import ReactApexChart from "react-apexcharts";
// @mui
import { Card, CardHeader, Box } from "@mui/material";
import { useChart } from "ui-component/pie-chart";
// components
// import { useChart } from '../../../components/chart';

// ----------------------------------------------------------------------

LineChart.propTypes = {
  title: PropTypes.string,
  subheader: PropTypes.string,
  chartData: PropTypes.array,
};

export default function LineChart({ title, subheader, chartData = [], ...other }) {
  // Hooks must be called before any early returns
  const chartOptions = useChart({
    plotOptions: { bar: { columnWidth: "16%" } },
    fill: { type: "solid" },
    xaxis: {
      type: "datetime",
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (y) => {
          if (typeof y !== "undefined") {
            return `${y.toFixed(0)}`;
          }
          return y;
        },
      },
    },
  });

  // Check data after hooks are called
  if (!chartData || chartData.length === 0) {
    return null;
  }

  const formattedData = chartData.map((item) => {
    const date = new Date(item.date);
    const day = String(date.getDate());
    const month = String(date.getMonth() + 1);
    return {
      x: `${month}-${day}`,
      y: item.revenueOfTheDate || 0,
    };
  });

  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} />

      <Box sx={{ p: 3, pb: 1 }} dir="ltr">
        <ReactApexChart
          type="line"
          series={[{ data: formattedData }]}
          options={chartOptions}
          height={364}
        />
      </Box>
    </Card>
  );
}
