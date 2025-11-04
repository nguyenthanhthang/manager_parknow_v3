import { Grid } from "@mui/material";
import React, { useEffect, useState, useCallback } from "react";
import Loading from "ui-component/back-drop/Loading";
import RechargeButton from "ui-component/buttons/recharge-button/RechargeButton";
import MainCard from "ui-component/cards/MainCard";
import Balance from "ui-component/cards/Wallet/Balance/Balance";
import Debt from "ui-component/cards/Wallet/Debt/Debt";
import RechargeModal from "ui-component/modal/wallet/Recharge/RechargeModal";
import { API_BASE_URL } from "utils/apiConfig";

const Wallet = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);

  const apiUrl = API_BASE_URL;
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user"); // Set the authentication status here
  const userData = JSON.parse(user);

  const fetchData = useCallback(async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    setLoading(true);
    try {
      const response = await fetch(
        `${apiUrl}/customer/wallet/${userData._id}`,
        requestOptions
      );
      if (response.ok) {
        const data = await response.json();
        if (data?.data) {
          setData(data.data);
        }
      } else {
        console.log(`Wallet API error: ${response.status} ${response.statusText}`);
        // Try alternative endpoint
        try {
          const altResponse = await fetch(
            `${apiUrl}/manager/wallet/${userData._id}`,
            requestOptions
          );
          if (altResponse.ok) {
            const altData = await altResponse.json();
            if (altData?.data) {
              setData(altData.data);
            }
          }
        } catch (altError) {
          console.log("Alternative wallet endpoint also failed:", altError);
        }
      }
    } catch (error) {
      console.log("Error fetching wallet data:", error);
    }
    setLoading(false);
  }, [apiUrl, token, userData._id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleOpenModal = () => {
    setIsOpen(!isOpen);
  };

  if (loading) {
    <Loading loading={loading} />;
  }

  return (
    <>
      <MainCard title="Ví của bạn">
        <Grid
          container
          direction="row"
          alignItems="flex-end"
          justifyContent="flex-end"
        >
          <RechargeButton onClick={handleOpenModal} />
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="space-evenly"
          alignItems="center"
          padding={5}
        >
          <Grid item xs={3}>
            <Balance data={data} />
          </Grid>
          <Grid item xs={3}>
            <Debt data={data} />
          </Grid>
        </Grid>
      </MainCard>

      <RechargeModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default Wallet;
