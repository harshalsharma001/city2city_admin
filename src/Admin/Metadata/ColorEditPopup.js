import React, { useEffect } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import SwiftVanApi from "../../helpers/Api";

const ColorEditPopup = ({
  colorEditshow,
  colorEditClosePopup,
  colorNameUpdate,
  setShowEditColor,
  colorDataList,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    reset();
    if (Object.keys(colorNameUpdate).length > 0) {
      setValue("ColourCodeName", colorNameUpdate.value_name);
    } else {
      setValue("ColourCodeName", "");
    }
  }, [colorNameUpdate]);

  const onSubmit = (data) => {
    updateApi(data);
  };

  const updateApi = (data) => {
    const trimmedColourName =
      data && data.ColourCodeName && data.ColourCodeName.trim();

    var PostData = new FormData();
    PostData.append("master_id", colorNameUpdate.id ? colorNameUpdate.id : "");
    PostData.append("name", trimmedColourName);
    PostData.append("keyName", "colours");
    let res = SwiftVanApi.UpdateMasterDataList(authToken, PostData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("UPDATE_COLOR_SUCCESSFULLY"), "success");
        setShowEditColor(false);
        colorDataList();
        reset();
        clearData();
      } else if (
        data.code === STATUS_CODES.INVALID_TOKEN ||
        data.data.code === STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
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

  const clearData = () => {
    setValue("ColourCodeName", "");
  };

  return (
    <>
      <Modal show={colorEditshow} onHide={colorEditClosePopup}>
        <div className="helperPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>{t("UPDATE_COLOR")} </Modal.Title>
              <span onClick={colorEditClosePopup}>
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
                      <Form.Label>{t("COLOR_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder={t("ENTER_COLOR_NAME")}
                        autoComplete="off"
                        name="ColourCodeName"
                        {...register("ColourCodeName", Validation.ColourCodeName)}
                        onChange={(e) => {
                          setValue("ColourCodeName", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                      />
                      {formState.errors.ColourCodeName && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.ColourCodeName.message)}
                        </p>
                      )}
                    </Form.Group>
                  </Col>
                </Row>

                <div className={Styles.AddVanBtn}>
                  <button type="submit">{t("UPDATE_COLOR")}</button>
                </div>
              </Form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ColorEditPopup;
