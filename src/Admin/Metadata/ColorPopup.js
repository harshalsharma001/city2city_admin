import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import { SketchPicker } from "react-color";
import { useTranslation } from "react-i18next";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Validation } from "../../Validation/Validation";

const ColorPopup = ({
  colorshow,
  colorClosePopup,
  colorDataList,
  colorList,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);

  const [selectedColor, setSelectedColor] = useState(""); 
  const handleColorChange = (color) => {
    setSelectedColor(color.hex);
  };

  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  const onSubmit = (data) => {
    createApi(data);
  };

  const createApi = (data) => {
    const trimmedColourCodeName =
      data && data.ColourCodeName && data.ColourCodeName.trim();

    var PostData = new FormData();
    // PostData.append("master_id", colorList.id ? colorList.id : "");
    PostData.append("name", trimmedColourCodeName);
    PostData.append("keyName", "colours");
    PostData.append("value_code", selectedColor);
    let res = SwiftVanApi.postMasterDataList(authToken, PostData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("CREATE_COLOR_SUCCESSFULLY"), "success");
        colorDataList();
        colorClosePopup();
        reset();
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

  return (
    <>
      <Modal show={colorshow} onHide={colorClosePopup}>
        <div className="colorPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>
                {t("ADD_NEW_COLOR")} {colorshow.id}
              </Modal.Title>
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
                    strokeWidth="3.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Modal.Header>

            <Modal.Body>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className={Styles.colorPopupMian}>
                  <div className={Styles.colorPopupInner}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("COLOR_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="ColourCodeName"
                        {...register(
                          "ColourCodeName",
                          Validation.ColourCodeName
                        )}
                        onChange={(e) => {
                          setValue("ColourCodeName", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                        placeholder={t("ENTER_COLOR_NAME")}
                        autoComplete="off"
                      />
                      {formState.errors.ColourCodeName && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.ColourCodeName.message)}
                        </p>
                      )}
                    </Form.Group>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("COLOR_CODE_NAME")}</Form.Label>
                      <div className={Styles.selectedColorBox}>
                        <SketchPicker
                           className={Styles.SketchPicker} 
                          color={selectedColor}
                          onChange={handleColorChange}
                        />
                      </div>
                    </Form.Group>

                    <div className={Styles.AddVanBtn}>
                      <button type="submit">{t("SUBMIT")}</button>
                    </div>
                  </div>
                </div>
              </form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ColorPopup;
