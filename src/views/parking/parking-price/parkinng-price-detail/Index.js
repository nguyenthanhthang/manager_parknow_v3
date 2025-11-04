import React, { useEffect, useState } from "react";
import ParkingPriceDetail from "./ParkingPriceDetail";
import { useParams } from "react-router";
import * as signalR from "@microsoft/signalr";
import { API_BASE_URL, SIGNALR_URL } from "utils/apiConfig";

const PriceDetail = () => {
  const { priceId } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const signalRUrl = SIGNALR_URL;

  const apiUrl = API_BASE_URL;

  useEffect(() => {
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const fetchDataPrice = async () => {
      setLoading(true);
      const res = await fetch(
        `${apiUrl}/timeline-management/${priceId}?pageNo=1&pageSize=11`,
        requestOptions
      );

      const data = await res.json();

      setRows(data.data.lstTimeLineRes);
      setLoading(false);
    };

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${signalRUrl}`)
      .build();
    console.log("connection", connection);

    connection
      .start()
      .then(() => console.log("Connection started!"))
      .catch((err) => console.error("Error: ", err));

    connection.on("LoadTimelineInManager", () => {
      fetchDataPrice();
    });

    fetchDataPrice();

    return () => {
      connection.stop();
    };
  }, [apiUrl, signalRUrl, token, priceId]);

  return (
    <>
      <ParkingPriceDetail rows={rows} loading={loading} />
    </>
  );
};

export default PriceDetail;
