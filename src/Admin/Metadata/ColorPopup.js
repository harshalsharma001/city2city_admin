import React, { useState } from "react";
import { Form} from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./metadata.module.css";
import { SketchPicker } from "react-color";
import { useTranslation } from "react-i18next";


const ColorPopup = ({ colorshow, colorClosePopup }) => {
  const { t } = useTranslation();

  const [selectedColor, setSelectedColor] = useState(""); // Initial color
  const handleColorChange = (color) => {
    setSelectedColor(color.hex);
  };

  return (
    <>
      <Modal show={colorshow.show} onHide={colorClosePopup}>
        <div className="colorPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>{t("ADD_NEW_COLOR")} {colorshow.id}</Modal.Title>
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
              <form >
                <div className={Styles.colorPopupMian}>
                  <div className={Styles.colorPopupInner}>
                    <div
                      className={Styles.SelectedColorPreview}
                      style={{ backgroundColor: selectedColor }}
                    >
                      {selectedColor}
                    </div>
                    <div className={Styles.selectedColorBox}>
                      <SketchPicker
                        color={selectedColor}
                        onChange={handleColorChange}
                      />
                    </div>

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
