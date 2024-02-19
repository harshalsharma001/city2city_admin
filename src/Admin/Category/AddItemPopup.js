import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "../Category/category.module.css"

const AddItemPopup = ({ addItemshow, addItemhandleClose }) => {
  return (
    <>
      <Modal show={addItemshow} onHide={addItemhandleClose}>
        <div className="helperPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>Add Item </Modal.Title>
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
                      <Form.Label>Item Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter name"
                        autoComplete="off"
                      />
                      <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <div className={Styles.AddVanBtn}>
                  <button type="submit">Add Item</button>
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
