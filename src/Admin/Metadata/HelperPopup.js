import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import { useTranslation } from "react-i18next";

function HelperPopup({ helpershow, helperClosePopup }) {
  const { t } = useTranslation();
  return (    
    <>
      <Modal show={helpershow} onHide={helperClosePopup}>  
      <div className="helperPopupMain">
        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>{t("ADD_HELPER")}</Modal.Title>
            <span onClick={helperClosePopup}>            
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
            <Form>
              <Row>
                <Col lg={12}>
                  <Form.Group className="popupInput">
                    <Form.Label>{t("TITLE")}</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder={`${t("ENTER_TITLE")}`}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
                </Col>        
              </Row>

              <div className={Styles.AddVanBtn}>
                <button type="submit">{t("ADD_HELPER")}</button>
              </div>
            </Form>
          </Modal.Body>
        </div>
        </div>
      </Modal>
    </>
  );
}

export default HelperPopup;
