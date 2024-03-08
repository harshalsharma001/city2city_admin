import React, { useRef, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { Col, Form, Row } from "react-bootstrap";
import Styles from "../Category/category.module.css";
import FileImg from "../../Assests/Images/FileInput.png";
import CameraImg from "../../Assests/Images/uploadCamera.png";
import { useTranslation } from "react-i18next";

const AddSubCategoryPopup = ({ show, handleClose }) => {
  const { t } = useTranslation();
  const [image, setImage] = useState("");

  const fileInputRef = useRef(null);
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileSelection = (event) => {
    const selectedFile = event.target.files[0];
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>{t("ADD_SUB_CATEGORY")}</Modal.Title>
            <span onClick={handleClose}>
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 2L2 12.3249M2 2L12.5 12.3249"
                  stroke="white"
                  strokeWidth="3.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Modal.Header>

          <Modal.Body>
            <div className={Styles.addVanUploadBtn}>
              <Row>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>{t("NAME")}</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder={`${t("ENTER_NAME")}`}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
              <div className={Styles.AddSubUploadDiv}>
                <h1>{t("UPLOAD_ICON")} </h1>
                <div className={Styles.vanUploadBtnInner}>
                  <div className={Styles.vanUploadImgIcon}>
                    <label htmlFor="fileInput">
                      <img
                        src={FileImg}
                        width="50px"
                        height="50px"
                        alt="File Icon"
                        style={{ cursor: "pointer" }}
                      />
                    </label>
                    <input
                      type="file"
                      id="fileInput"
                      style={{ display: "none" }}
                      onChange={handleFileSelection}
                    />
                  </div>
                  <p>{t("UPLOAD_ICON_PNG")}</p>
                  <div>
                    {/* Hidden file input element */}
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                      onChange={handleFileSelection}
                    />
                    {/* Button to trigger file dialog */}
                    <button type="button" onClick={handleButtonClick}>
                      <img src={CameraImg} alt="Camera" />
                      {t("UPLOAD")}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className={Styles.AddVanBtn}>
              <button type="submit">{t("ADD_SUBCATEGORY")}</button>
            </div>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
};

export default AddSubCategoryPopup;
