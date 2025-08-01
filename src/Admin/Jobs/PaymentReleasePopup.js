import React, { useState } from "react";
import styles from "../../Validation/Alert.module.css";
import { useTranslation } from "react-i18next";
import Modal from "react-bootstrap/Modal";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { MdCancel } from "react-icons/md";
import Loader from "../../Validation/LoadingSpinner";

function PaymentReleasePopup(props) {
  const { userToken } = useSelector((state) => state.user);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  // -----------remove--Assigned--User-----------------
  const paymentReleaseStatus = () => {
    setIsLoading(true);
    let requestData = new FormData();
    requestData.append("job_id", props.jobData.id);
    let res = SwiftVanApi.paymentRelease(requestData, userToken);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("PAYMENT_RELEASE_SUCCESSFULLY"), "success");
        props.paymentReleaseClosePopup();
        props.fetchJobDetail();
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

  const handleDriverPaymentRelease = () => {
    setIsLoading(true);
    let requestData = new FormData();
    requestData.append("job_ids", props.jobData.id);

    let res = SwiftVanApi.driverPaymentRelease(userToken, requestData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(msg, "success");
        setIsLoading(false);
        props.paymentReleaseClosePopup();
        props.fetchJobDetail();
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
          Toster(t(ResponseCode) || msg, "error");
        }
      }
    });
  };

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal
        show={props.paymentReleasePopup}
        onHide={props.paymentReleaseClosePopup}
      >
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={props.paymentReleaseClosePopup} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>{t("ARE_YOU_SURE_PAYMENT_RELEASE")}</p>
            </div>

            <div className={styles.buttonContainer}>
              <button
                className={styles.buttonNo}
                onClick={props.paymentReleaseClosePopup}
              >
                {t("NO")}
              </button>
              <button
                className={styles.buttonYes}
                // onClick={() => paymentReleaseStatus(props.jobData.id)}
                onClick={() => handleDriverPaymentRelease()}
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

export default PaymentReleasePopup;
