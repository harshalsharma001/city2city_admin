import Modal from "react-bootstrap/Modal";
import styles from "./AddVanPopup.module.css";
import { MdCancel } from "react-icons/md";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { userLogoutClear } from "../../../../Redux/Slices/userSlice";
import Toster from "../../../../Utils/Toster";
import { STATUS_CODES } from "../../../../Utils/StatusCode";
import { STATUS_MSG } from "../../../../Utils/StatusMsg";
import SwiftVanApi from "../../../../helpers/Api";

//---------function for vehicle type popup modal---------
function VehicleTypeModal({
  vehicleTypeModal,
  setVehicleTypeModal,
  selectVehicle,
  setSelectVehicle,
  clearErrors,
  setValue,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [vehicleList, setVehicleList] = useState("");
  const authToken = useSelector((state) => state.user.userToken);
  const [isLoading, setIsLoading] = useState(false);

  // ----------- function for manage vehicle select onChange----------------
  const handleVehicleChange = (vehicle) => {
    setSelectVehicle({
      id: vehicle.id,
      vehicle_name: vehicle.vehicle_name,
    });
    setValue("vanType", vehicle.vehicle_name);
    clearErrors("vanType");
  };

  // --------function for driver vehicle type list Info api call--------
  useEffect(() => {
    fetchVehicleTypeList();
  }, []);

  //----- vehicleTypeList------
  const fetchVehicleTypeList = () => {
    let res = SwiftVanApi.vehicleTypeLists(authToken);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setVehicleList(data && data.data && data.data.vehicleList);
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

  // --------function for vehicle select--------
  const handleVehicle = () => {
    setVehicleTypeModal(false);
  };

  return (
    <div
      className="modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal
        show={vehicleTypeModal}
        onHide={() => {
          setVehicleTypeModal(false);
        }}
        className="colorModal"
        backdrop="static"
      >
        <Modal.Header>
          <div className={styles.modalHeader}>
            <h4>{t("VEHICLE_SELECT")}</h4>
            <MdCancel
              onClick={() => {
                setVehicleTypeModal(false);
              }}
            />
          </div>
        </Modal.Header>

        <Modal.Body>
          <>
            {vehicleList &&
              vehicleList.length > 0 &&
              vehicleList.map((vehicle, index) => (
                <div className="vehicleInput" key={index}>
                  <input
                    type="radio"
                    id={vehicle.id}
                    name="select"
                    value={vehicle.vehicle_name}
                    checked={selectVehicle && selectVehicle.id === vehicle.id}
                    onChange={() => handleVehicleChange(vehicle)}
                  />
                  <label
                    htmlFor={vehicle.id}
                    className={styles.vehicleInputDisplay}
                  >
                    <div className={styles.vehicleInputText}>
                      <h2>{vehicle.vehicle_name}</h2>
                      <p>{vehicle.vehicle_description}</p>
                    </div>
                    <img src={vehicle.vehicle_image} alt="vehicle-img" />
                  </label>
                </div>
              ))}
            <div className={styles.updateBtn}>
              <button
                type="submit"
                onClick={() => {
                  handleVehicle();
                }}
              >
                {t("DONE")}
              </button>
            </div>
          </>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default VehicleTypeModal;
