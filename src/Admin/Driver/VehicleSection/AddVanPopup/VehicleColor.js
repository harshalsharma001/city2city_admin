import { Form } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import styles from "./AddVanPopup.module.css";
import { MdCancel } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { STATUS_CODES } from "../../../../Utils/StatusCode";
import { userLogoutClear } from "../../../../Redux/Slices/userSlice";
import { STATUS_MSG } from "../../../../Utils/StatusMsg";
import SwiftVanApi from "../../../../helpers/Api";
import Toster from "../../../../Utils/Toster";

//---------function for vehicle color select popup modal---------
function VehicletColorModal({
  vehicleColorModal,
  setVehicleColorModal,
  setValue,
  selectVehicleColor,
  setSelectVehicleColor,
  clearErrors,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [vehicleColor, setVehicleColor] = useState("");
  const authToken = useSelector((state) => state.user.userToken);
  const [isLoading, setIsLoading] = useState(false);

  // ----------- function for manage select vehicle color----------------
  const handleColorChange = (color) => {
    setSelectVehicleColor({
      id: color.id,
      value_name: color.value_name,
    });
    // setValue("vehicleColor", color.value_name);
    // clearErrors("vehicleColor");
  };

  // --------function for driver vehicle list Info api call--------
  useEffect(() => {
    fetchcolorDataList();
  }, []);

  //----- colorList------
  const fetchcolorDataList = () => {
    let res = SwiftVanApi.masterDataLists(authToken, "colours");
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setVehicleColor(data && data.data && data.data.colours);
        setIsLoading(false);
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

  const handleSumbitColor = () => {
    setValue("vehicleColor", selectVehicleColor.value_name);
    clearErrors("vehicleColor");
    setVehicleColorModal(false);
  };

  return (
    <div
      className="modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal
        show={vehicleColorModal}
        onHide={() => {
          setVehicleColorModal(false);
        }}
        className="colorModal"
        backdrop="static"
      >
        <Modal.Header>
          <div className={styles.modalHeader}>
            <h4>{t("SELECT_VEHICLE_COLOR")}</h4>
            <MdCancel
              onClick={() => {
                setVehicleColorModal(false);
              }}
            />
          </div>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3 colorInput">
            {vehicleColor &&
              vehicleColor.length > 0 &&
              vehicleColor.map((item, index) => (
                <div className={styles.inpuColorBox} key={index}>
                  <label
                    htmlFor={item.id}
                    className={
                      selectVehicleColor.id === item.id
                        ? styles.activeFloor
                        : ""
                    }
                  >
                    {item.value_name}
                  </label>
                  <input
                    type="radio"
                    id={item.id}
                    name="vehiclecolor"
                    value={item.value_name}
                    checked={
                      selectVehicleColor && selectVehicleColor.id === item.id
                    }
                    onChange={() => handleColorChange(item)}
                  />
                </div>
              ))}
          </Form.Group>
          <div className={styles.updateBtn}>
            <button
              type="submit"
              onClick={() => {
                // setVehicleColorModal(false);
                handleSumbitColor();
              }}
            >
              {t("DONE")}
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default VehicletColorModal;
