import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import { Col, Form, Row } from "react-bootstrap";
import Styles from "../Commission/Commission.module.css";

const Commission = () => {
  return (
    <div className="adminPageWrapper">
      <div className="adminPageInner">
        <div className="adminPageInner_sidebar">
          <Sidebar />
        </div>
        <div className="adminPageInner_rightside">
          <div className="headersection">
            <Header />
          </div>

          <div className="adminPageInner_heading">
            <div className="commissionSection">
              <div className={Styles.commissionMainSection}>
                <h5>Commission</h5>

                <Row>
                  <Col lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>Commission Rate</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="5%"
                        autoComplete="off"
                      />
                      <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <div className={Styles.AddVanBtn}>
                  <button type="submit">Update</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Commission;
