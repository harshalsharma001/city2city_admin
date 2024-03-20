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
import { useDispatch, useSelector } from "react-redux";
import SwiftVanApi from "../../helpers/Api";
import { SketchPicker } from "react-color";

const ColorEditPopup = ({
  colorEditshow,
  colorEditClosePopup,
  colorNameUpdate,
  setShowEditColor,
  colorDataList,
  selectedColor,
  handleColorChange
}) => {
  const { t } = useTranslation();

  const [color, setcolor] = useState("")
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  


  useEffect(() => {
    reset();
    if (Object.keys(colorNameUpdate).length > 0) {
      setValue("ColourName", colorNameUpdate.value_name);
      setValue("ColourCode", colorNameUpdate.value_code);
    } else {
      setValue("ColourName", "");
      setValue("ColourCode", "");
    }
  }, [colorNameUpdate]);

  const onSubmit = (data) => {
    updateApi(data);
  };

  const updateApi = (data) => {
    const trimmedColourName =
      data && data.ColourName && data.ColourName.trim();

    var PostData = new FormData();
    PostData.append("master_id", colorNameUpdate.id ? colorNameUpdate.id : "");
    PostData.append("name", trimmedColourName);
    PostData.append("keyName", "colours");
    // PostData.append("value_code")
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
    setValue("ColourCode", "");
  };

  return (
    <>
      <Modal show={colorEditshow} onHide={colorEditClosePopup}>
        <div className="ColorEditPopup">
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

            <Modal.Body >
              <Form onSubmit={handleSubmit(onSubmit)} >
                <Row style={{display:"flex",justifyContent:"center",alignItems:"center", flexDirection:"column"}} >
                  <Col lg={9} md={10} sm={12} >
                    <Form.Group className="popupInput">
                      <Form.Label>{t("COLOR_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder={t("ENTER_COLOUR_NAME")}
                        autoComplete="off"
                        name="ColourName"
                        {...register("ColourName", Validation.ColourName)}
                        onChange={(e) => {
                          setValue("ColourName", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                      />
                      {formState.errors.ColourName && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.ColourName.message)}
                        </p>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg={9} md={10} sm={12}>
                  {/* <Form.Group className="popupInput">
                      <Form.Label>{t("COLOR_CODE_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder={t("ENTER_COLOUR_CODE")}
                        autoComplete="off"
                     
                        name="ColourCode"
                        {...register("ColourCode", Validation.ColourCode)}
                        onChange={(e) => {
                          setValue("ColourCode", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                      />
                      {formState.errors.ColourCode && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.ColourCode.message)}
                        </p>
                      )}
                    </Form.Group> */}
                  {/* <Form.Group className="popupInput">
                      <Form.Label>{t("COLOR_CODE_NAME")}</Form.Label>
                      <div
                      className={Styles.SelectedColorPreview}
                      style={{ backgroundColor: selectedColor }}
                    >
                      {selectedColor}
                    </div>
                      <div className={Styles.selectedColorBox}>
                        
                       <SketchPicker
                           className={Styles.SketchPicker} 
                          color={selectedColor}
                          onChange={handleColorChange}
                        />
                      </div>
                    </Form.Group> */}
                    <Form.Group className="popupInput">
  <Form.Label>{t("COLOR_CODE_NAME")}</Form.Label>
  <div className={Styles.SelectedColorPreview} style={{ backgroundColor: selectedColor }}>
    {selectedColor}
  </div>
  <div className={Styles.selectedColorBox}>
    <SketchPicker
      className={Styles.SketchPicker} 
      color={selectedColor}
      onChange={handleColorChange}
    />
  </div>
  <Form.Control
    type="text"
    placeholder={t("ENTER_COLOUR_CODE")}
    autoComplete="off"
    value={selectedColor} // Use selectedColor as the value
    name="ColourCode"
    {...register("ColourCode", Validation.ColourCode)}
    onChange={(e) => {
      setValue("ColourCode", e.target.value, {
        shouldValidate: true,
      });
    }}
    style={{display:"none"}}
  />
  {formState.errors.ColourCode && (
    <p style={{ color: "red", marginBottom: 1 }}>
      {t(formState.errors.ColourCode.message)}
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
        </div>
      </Modal>
    </>
  );
};

export default ColorEditPopup;
