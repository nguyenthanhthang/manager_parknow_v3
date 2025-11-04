import React, { useEffect, useCallback } from "react";
import DataTable from "./Booking";
import { useState } from "react";
// import * as signalR from "@microsoft/signalr";
import { API_BASE_URL } from "utils/apiConfig";

const Booking = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiUrl = API_BASE_URL;
  // const signalRUrl = SIGNALR_URL;
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);

  // useEffect(() => {
  //   const connection = new signalR.HubConnectionBuilder()
  //     .withUrl(`${signalRUrl}`)
  //     .build();
  //   console.log("connection", connection);

  //   connection
  //     .start()
  //     .then(() => console.log("Connection started!"))
  //     .catch((err) => console.error("Error: ", err));

  //   connection.on("LoadKeeperAccounts", () => {
  //     fetchData();
  //   });

  //   fetchData();

  //   return () => {
  //     connection.stop();
  //   };
  // }, []);

  const fetchData = useCallback(async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    setLoading(true);
    const response = await fetch(
      `${apiUrl}/booking-management/request/${userData._id}?pageNo=1&pageSize=11`,
      requestOptions
    );
    const data = await response.json();
    setRows(data.data);
    setLoading(false);
  }, [apiUrl, token, userData._id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <DataTable rows={rows} loading={loading} />
    </>
  );
};

export default Booking;
