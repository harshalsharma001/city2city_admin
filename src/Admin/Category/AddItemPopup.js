import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "../Category/category.module.css";
import { useTranslation } from "react-i18next";

const AddItemPopup = ({ addItemshow, addItemhandleClose }) => {
  const { t } = useTranslation();
  
  return (
    <>
      <Modal show={addItemshow} onHide={addItemhandleClose}>
        <div className="helperPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>{t("ADD_ITEM")} </Modal.Title>
              <span onClick={addItemhandleClose}>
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
              <Form>
                <Row>
                  <Col lg={12}>
                    <Form.Group className="popupInput mb-3">
                      <Form.Label>{t("ITEM_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder={`${t("ENTER_NAME")}`}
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
                          <Form.Control
                            // type="number"
                          
                            placeholder={`${t("MINIMUM_TIME_INPUT")}`}
                          
                          />
                        </div>

                        <div className={Styles.CategoryDevider}></div>
                        <div className={Styles.SelectDuration}>
                          <div className={Styles.SelectDurationInner}>
                            {t("MIN")}
                            <p></p>{" "}
                          </div>
                        </div>
                      </div>
                    </Form.Group>
                  </Col>
                </Row>

                <div className={Styles.AddVanBtn}>
                  <button type="submit">{t("ADD_ITEM")}</button>
                </div>
              </Form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AddItemPopup;
