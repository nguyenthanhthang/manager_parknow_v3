import React from "react";
import MainCard from "ui-component/cards/MainCard";
import ParkingImage from "ui-component/parking/parking-images/ParkingImage";

const SingleParkingImage = () => {
  return (
    <>
      <MainCard title={"Hình ảnh bãi xe"}>
        {/* <Grid item xs={12}>
          <SubCardStaff
            startComponent=""
            endComponent={
              <CreateButton
              onClick={() => handleOpenModalCreate("createModalStaff")}
              />
            }
          >
            <SearchSection />
          </SubCardStaff>
        </Grid> */}
        {/* <CreateButton /> */}
        {/* <CreateButton /> */}
        <ParkingImage />
      </MainCard>
    </>
  );
};

export default SingleParkingImage;
