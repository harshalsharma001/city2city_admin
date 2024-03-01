import { useRef } from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import FileImg from "../../Assests/Images/FileInput.png";
import CameraImg from "../../Assests/Images/uploadCamera.png";
import { useTranslation } from "react-i18next";

function MetadataPopup({ show, handleClose }) {
  const { t } = useTranslation();
  const fileInputRef = useRef(null);
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileSelection = (event) => {
    // const selectedFile = event.target.files[0]
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>{t("ADD_VAN")}</Modal.Title>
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
              <h1>{t("IMAGE")}</h1>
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
                <p>{t("UPLOAD_VAN_IMAGE")}</p>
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

            <Form>
              <Row>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>{t("VAN_NAME")}</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder={`${t("ENTER_VEHICLE_NAME")}`}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="CreateInput">
                    <Form.Label>{t("MINIMUM_TIME")}</Form.Label>
                    <div style={{ display: "flex", position: "relative" }}>
                      <div style={{ width: "100%" }}>
                        <Form.Control type="text" placeholder={`${t("MINIMUM_TIME_INPUT")}`}/>
                      </div>

                      <div className={Styles.CategoryDevider}></div>
                      <Form.Select
                        aria-label="Default select example"
                        className={Styles.SelectDuration}
                      >
                        <option>{t("MIN")}</option>
                        <option value="1">10 Min</option>
                        <option value="2">8 Min</option>
                        <option value="3">12 Min</option>
                      </Form.Select>
                    </div>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>{t("DESCRIPTION")}</Form.Label>

                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder={`${t("ENTER_DESCRIPTION")}`}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <div className={Styles.AddVanBtn}>
                <button type="submit">{t("ADD_VAN")}</button>
              </div>
            </Form>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
}

export default MetadataPopup;
