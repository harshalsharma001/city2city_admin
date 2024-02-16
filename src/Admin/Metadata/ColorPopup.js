import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";

const ColorPopup = ({colorshow,colorClosePopup}) => {
  return (
    <>
    <Modal show={colorshow} onHide={colorClosePopup}>  
    <div className="helperPopupMain">
      <div className="addVanPopupMain">
        <Modal.Header>
          <Modal.Title>Add New Color</Modal.Title>
          <span onClick={colorClosePopup}>            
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

            <div className={Styles.AddVanBtn}>
              <button type="submit">Submit</button>
            </div>
          </Form>
        </Modal.Body>
      </div>
      </div>
    </Modal>
  </>
  )
}

export default ColorPopup
