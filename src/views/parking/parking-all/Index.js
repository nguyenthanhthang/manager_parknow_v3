import React, { useEffect, useState } from "react";
import MyParkingAll from "./ParkingAll";
import Loading from "ui-component/back-drop/Loading";
import * as signalR from "@microsoft/signalr";
import { API_BASE_URL, SIGNALR_URL } from "utils/apiConfig";

const ParkingAll = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiUrl = API_BASE_URL;
  const signalRUrl = SIGNALR_URL;
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);

  useEffect(() => {
    // Try Bearer (capital B) - OAuth2 standard format
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    // Debug token before making request
    console.log("[ParkingAll DEBUG] Making request with:", {
      url: `${apiUrl}/parkings?managerId=${userData._id}&pageNo=1&pageSize=11`,
      tokenExists: !!token,
      tokenLength: token?.length,
      authHeader: requestOptions.headers.Authorization?.substring(0, 30) + "...",
    });

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${apiUrl}/parkings?managerId=${userData._id}&pageNo=1&pageSize=11`,
          requestOptions
        );
        
        console.log("[ParkingAll DEBUG] Response:", {
          status: response.status,
          statusText: response.statusText,
          ok: response.ok,
        });
        if (response.ok) {
          const data = await response.json();
          if (data?.data) {
            setRows(data.data);
          }
        } else {
          if (response.status === 401) {
            console.error("Unauthorized: Access is Denied due invalid credential.");
          } else {
            console.error(`API error: ${response.status} ${response.statusText}`);
          }
        }
      } catch (error) {
        console.error("Error fetching parking data:", error);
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

    connection.on("LoadParkingInAdmin", () => {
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
      <MyParkingAll rows={rows} />
    </>
  );
};

export default ParkingAll;
