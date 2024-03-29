import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Validation } from "../../Validation/Validation";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../Validation/LoadingSpinner";

const PropertyPopup = ({
  propertyshow,
  propertyClosePopup,
  setShowProperty,
  propertyDataList,
  propertyUpdate,
  isUpdate,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, setValue, formState, reset, clearErrors } =
    useForm({
      mode: "onChange",
    });

  const clearData = () => {
    setValue("PropertyTypes", "");
  };

  useEffect(() => {
    if (isUpdate === false) {
      reset();
      clearErrors();
    }
  }, [propertyshow]);

  useEffect(() => {
    reset();
    if (Object.keys(propertyUpdate).length > 0) {
      setValue("PropertyTypes", propertyUpdate.value_name);
    } else {
      setValue("PropertyTypes", "");
    }
  }, [propertyUpdate, propertyshow]);

  const onSubmit = (data) => {
    isUpdate === true ? updateApi(data) : createApi(data);
  };

  const createApi = (data) => {
    const trimmedPropertyName =
      data && data.PropertyTypes && data.PropertyTypes.trim();

    var PostData = new FormData();
    PostData.append("master_id", propertyUpdate.id ? propertyUpdate.id : "");
    PostData.append("name", trimmedPropertyName);
    PostData.append("keyName", "property_types");
    setIsLoading(true);
    let res = SwiftVanApi.postMasterDataList(authToken, PostData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setIsLoading(false);
        Toster(t("CREATE_PROPERTY_SUCCESSFULLY"), "success");
        setShowProperty(false);
        propertyDataList();
        reset();
        clearData();
      } else if (
        (data && data.code === STATUS_CODES.INVALID_TOKEN) ||
        (data && data.data && data.data.code === STATUS_CODES.INVALID_TOKEN)
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
        setIsLoading(false);
      } else {
        setIsLoading(false);
        if (
          data &&
          data.data &&
          data.data.code === STATUS_CODES.SERVER_VALIDATION
        ) {
          Toster(msg, "error");
        } else {
          Toster(t(ResponseCode), "error");
        }
      }
    });
  };

  const updateApi = (data) => {
    const trimmedPropertyName =
      data && data.PropertyTypes && data.PropertyTypes.trim();

    var PostData = new FormData();
    PostData.append("master_id", propertyUpdate.id ? propertyUpdate.id : "");
    PostData.append("name", trimmedPropertyName);
    PostData.append("keyName", "property_types");
    setIsLoading(true);
    let res = SwiftVanApi.UpdateMasterDataList(authToken, PostData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setIsLoading(false);
        Toster(t("UPDATE_PROPERTY_SUCCESSFULLY"), "success");
        setShowProperty(false);
        propertyDataList();
        reset();
        clearData();
      } else if (
        (data && data.code === STATUS_CODES.INVALID_TOKEN) ||
        (data && data.data && data.data.code === STATUS_CODES.INVALID_TOKEN)
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
        setIsLoading(false);
      } else {
        setIsLoading(false);
        if (
          data &&
          data.data &&
          data.data.code === STATUS_CODES.SERVER_VALIDATION
        ) {
          Toster(msg, "error");
        } else {
          Toster(t(ResponseCode), "error");
        }
      }
    });
  };

  useEffect(() => {
    reset();
  }, []);

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal show={propertyshow} onHide={propertyClosePopup}>
        <div className="helperPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              {propertyUpdate && propertyUpdate.id ? (
                <Modal.Title>{t("UPDATE_PROPERTY_TYPE")} </Modal.Title>
              ) : (
                <Modal.Title>{t("ADD_PROPERTY_TYPE")} </Modal.Title>
              )}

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
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("PROPERTY_TYPE")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="PropertyTypes"
                        {...register("PropertyTypes", Validation.PropertyTypes)}
                        onChange={(e) => {
                          setValue("PropertyTypes", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                        placeholder={t("ENTER_PROPERTY_TYPE")}
                        autoComplete="off"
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
                  {propertyUpdate && propertyUpdate.id ? (
                    <button type="submit">{t("UPDATE_PROPERTY_BTN")}</button>
                  ) : (
                    <button type="submit">{t("ADD_PROPERTY_BTN")}</button>
                  )}
                </div>
              </Form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PropertyPopup;
