import React, { useEffect, useState } from "react";
import MyParkingPrice from "./ParkingPrice";
import * as signalR from "@microsoft/signalr";
import { API_BASE_URL, SIGNALR_URL } from "utils/apiConfig";

const ParkingPrice = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const signalRUrl = SIGNALR_URL;

  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const userData = JSON.parse(user);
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
        `${apiUrl}/parking-price?ManagerId=${userData._id}&PageNo=1&PageSize=11`,
        requestOptions
      );

      const data = await res.json();
      console.log("data", data.data);

      setRows(data.data);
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

    connection.on("LoadParkingPrice", () => {
      fetchDataPrice();
    });

    fetchDataPrice();

    return () => {
      connection.stop();
    };
  }, [apiUrl, signalRUrl, token, userData._id]);

  return (
    <>
      <MyParkingPrice rows={rows} loading={loading} />
    </>
  );
};

export default ParkingPrice;
