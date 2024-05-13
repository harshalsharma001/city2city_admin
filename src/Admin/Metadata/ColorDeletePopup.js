import Modal from "react-bootstrap/Modal";
import styles from "../../Validation/Alert.module.css";
import { MdCancel } from "react-icons/md";
import { useTranslation } from "react-i18next";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { useState } from "react";
import Loader from "../../Validation/LoadingSpinner";
import { ErrorCodeColorDelete } from "../../Utils/Constant";

function ColorDeletePopup(props) {
  const authToken = useSelector((state) => state.user.userToken);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  // ----------- function for manage checkbox----------------
  const deleteEnquiryTypeLists = (id) => {
    setIsLoading(true);
    let res = SwiftVanApi.deleteMasterDataList(authToken, id);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setIsLoading(false);
        Toster(t("DELETE_COLOR_SUCCESSFULLY"), "success");
        props.ColorDeleteHandleClose();
        props.colorDataList();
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
        } else if (
          data &&
          data.data &&
          data.data.code === ErrorCodeColorDelete
        ) {
          Toster(t("COLOR_DELETE_POPUP_TOSTER_MESSAGE"), "error");
        } else {
          Toster(t(ResponseCode), "error");
        }
      }
    });
  };

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal show={props.colorDeteteShow} onHide={props.ColorDeleteHandleClose}>
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={props.ColorDeleteHandleClose} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>{t("ARE_YOU_SURE_DELETE_COLOR")}</p>
            </div>

            <div className={styles.buttonContainer}>
              <button
                className={styles.buttonNo}
                onClick={props.ColorDeleteHandleClose}
              >
                {t("NO")}
              </button>
              <button
                className={styles.buttonYes}
                onClick={() => deleteEnquiryTypeLists(props.id)}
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

export default ColorDeletePopup;
