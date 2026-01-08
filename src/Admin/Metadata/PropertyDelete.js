import styles from "../../Validation/Alert.module.css";
import { useTranslation } from "react-i18next";
import Modal from "react-bootstrap/Modal";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { useState } from "react";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { MdCancel } from "react-icons/md";
import Loader from "../../Validation/LoadingSpinner";

function PropertyDelete(props) {
  const authToken = useSelector((state) => state.user.userToken);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  // ----------- function for manage checkbox----------------
  const deletePropertyTypeLists = (id) => {
    setIsLoading(true);
    let res = SwiftVanApi.deleteMasterDataList(authToken, id);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setIsLoading(false);
        Toster(t("DELETE_PROPERTY_TYPE_SUCCESSFULLY"), "success");
        props.propertyDeleteHandleClose();
        props.propertyDataList();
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

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal
        show={props.propertyDeteteShow}
        onHide={props.propertyDeleteHandleClose}
      >
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={props.propertyDeleteHandleClose} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>{t("ARE_YOU_SURE_PROPERTY_TYPE")}</p>
            </div>

            <div className={styles.buttonContainer}>
              <button
                className={styles.buttonNo}
                onClick={props.propertyDeleteHandleClose}
              >
                {t("NO")}
              </button>
              <button
                className={styles.buttonYes}
                onClick={() => deletePropertyTypeLists(props.id)}
              >
                {t("YES")}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default PropertyDelete;
