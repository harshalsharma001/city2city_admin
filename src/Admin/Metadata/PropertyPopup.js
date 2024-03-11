import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Validation } from "../../Validation/Validation";

const PropertyPopup = ({propertyshow,propertyClosePopup}) => {
  const { t } = useTranslation();
  const { register, handleSubmit, setValue, formState } = useForm({
    mode: "onChange",
  });

  const onSubmit = (data) => {
     
      
  }

  return (
    <>
    <Modal show={propertyshow} onHide={propertyClosePopup}>  
    <div className="helperPopupMain">
      <div className="addVanPopupMain">
        <Modal.Header>
          <Modal.Title>{t("ADD_PROPERTY_TYPE")} </Modal.Title>
          <span onClick={propertyClosePopup}>            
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
          <Form   onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col lg={12}>
                <Form.Group className="popupInput">
                  <Form.Label>{t("PROPERTY_TYPE")}</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={t("ENTER_PROPERTY_TYPE")}
                    autoComplete="off"
                    {...register("PropertyTypes", Validation.PropertyTypes)}
                      onChange={(e) => {
                        setValue(
                          "PropertyTypes",
                          e.target.value.replace(/\s/g, ""),
                          {
                            shouldValidate: true,
                          }
                        );
                      }}
                  />
                  {formState.errors.PropertyTypes && (
                      <p style={{ color: "red", mb: 1 }}>
                        {t(formState.errors.PropertyTypes.message)}
                      </p>
                    )}
             
                </Form.Group>
              </Col>        
            </Row>

            <div className={Styles.AddVanBtn}>
              <button type="submit">{t("ADD_PROPERTY_TYPE")}</button>
            </div>
          </Form>
        </Modal.Body>
      </div>
      </div>
    </Modal>
  </>
  )
}

export default PropertyPopup
