import React, { useEffect, useState } from "react";
import Loading from "ui-component/back-drop/Loading";
import * as signalR from "@microsoft/signalr";
import MyVNPay from "./VNPay";
import { API_BASE_URL, SIGNALR_URL } from "utils/apiConfig";

const VNPay = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiUrl = API_BASE_URL;
  const signalRUrl = SIGNALR_URL;
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);

  useEffect(() => {
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const fetchData = async () => {
      setLoading(true);
      const response = await fetch(
        `${apiUrl}/vnpay/user/${userData._id}`,
        requestOptions
      );
      const data = await response.json();
      setRows(data.data);
      setLoading(false);
    };

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${signalRUrl}`)
      .build();

    connection
      .start()
      .then(() => console.log("Connection started!"))
      .catch((err) => console.error("Error: ", err));

    connection.on("LoadVnPays", () => {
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

  return (
    <>
      <MyVNPay rows={rows} />
    </>
  );
};

export default VNPay;
