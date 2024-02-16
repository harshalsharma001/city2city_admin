import { useRef} from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import FileImg from "../../Assests/Images/FileInput.png";
import CameraImg from "../../Assests/Images/uploadCamera.png";


function MetadataPopup({ show, handleClose }) {
  const fileInputRef = useRef(null);
  const handleButtonClick = () => {
    fileInputRef.current.click();
  }

  const handleFileSelection = (event) => {
    const selectedFile = event.target.files[0]
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>Add Van</Modal.Title>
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
                  stroke-width="3.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
          </Modal.Header>

          <Modal.Body>
            <div className={Styles.addVanUploadBtn}>
              <h1>Image</h1>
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
                <p>Upload Van Image</p>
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
                    Upload
                  </button>
                </div>
              </div>
            </div>

            <Form>
              <Row>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>Van name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter vehicle name"
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>Description</Form.Label>

                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Enter description"
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <div className={Styles.AddVanBtn}>
                <button type="submit">Add Van</button>
              </div>
            </Form>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
}

export default MetadataPopup;
