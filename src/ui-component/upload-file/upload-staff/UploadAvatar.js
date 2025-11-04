import { useEffect, useState } from "react";
import axios from "axios";
// import { CloudinaryContext, Image } from "cloudinary-react";
// import "./UploadFront.scss";

import FolderIcon from "../assets/FolderIcon.png";
import CloseIcon from "../assets/CloseIcon.svg";
import { BoxUpload, ImagePreview } from "./style";
import Spinner from "ui-component/back-drop/Spinner";
import { API_BASE_URL } from "utils/apiConfig";

const UploadAvatar = (props) => {
  const { setAvatar, avatar, edit } = props;
  const [image, setImage] = useState("");
  const [isUploaded, setIsUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const apiUrl = API_BASE_URL;

  // const clientId = "053414b7c8fa0c7";

  useEffect(() => {
    if (avatar) {
      setImage(avatar);
      setIsUploaded(true);
    }
  }, [avatar]);
  // console.log("avatar", avatar);

  function handleImageChange(e) {
    if (e.target.files && e.target.files[0]) {
      let reader = new FileReader();

      reader.onload = async function (e) {
        setImage(e.target.result);
        setIsUploaded(true);
        const blob = await fetch(e.target.result).then((res) => res.blob());
        const formData = new FormData();
        formData.append("file", blob, "filename.png");
        setLoading(true);
        axios.post(`${apiUrl}/upload-image`, formData).then((response) => {
          // console.log("link hình mặt trước", response.data.link);
          setAvatar(response.data.link);
          setLoading(false);
        });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  }

  if (loading) {
    return (
      <>
        <BoxUpload>
          <Spinner />
        </BoxUpload>
      </>
    );
  }

  return (
    <>
      <BoxUpload>
        <div className="image-upload">
          {!isUploaded ? (
            <>
              <label htmlFor="upload-input">
                <img
                  src={FolderIcon}
                  draggable={"false"}
                  alt="placeholder"
                  width={"70px"}
                  height={"70px"}
                />
                <p style={{ color: "#444" }}>Tải ảnh lên</p>
              </label>
              <input
                id="upload-input"
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleImageChange}
              />
            </>
          ) : (
            <ImagePreview>
              {avatar && !edit ? (
                <></>
              ) : (
                <img
                  className="close-icon"
                  src={CloseIcon}
                  alt="CloseIcon"
                  onClick={() => {
                    setIsUploaded(false);
                    setImage(null);
                  }}
                  style={{ top: "-6px", right: "-2px" }}
                />
              )}
              <div
                style={{
                  width: "160px",
                  height: "140px",
                  objectFit: "cover",
                }}
              >
                <img
                  src={image}
                  alt="uploaded-img"
                  width={"100%"}
                  style={{ borderRadius: "20px", height: "100%" }}
                  draggable={false}
                />
              </div>
            </ImagePreview>
          )}
        </div>
      </BoxUpload>
    </>
  );
};
export default UploadAvatar;
