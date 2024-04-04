import React from 'react'
import Modal from "react-bootstrap/Modal";
import styles from "../../Validation/Alert.module.css";
import { MdCancel } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import Loader from "../../Validation/LoadingSpinner";

function CouponDeletePopup(props) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);


  const deleteCouponLists = (id) => {
  };

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal
        show={props.couponDeletePopupShow}
        onHide={props.CouponDeleteHandleClose}
      >
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={props.CouponDeleteHandleClose} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>{t("ARE_YOU_SURE_DELETE_COUPON")}</p>
            </div>

            <div className={styles.buttonContainer}>
              <button
                className={styles.buttonNo}
                onClick={props.CouponDeleteHandleClose}
              >
                {t("NO")}
              </button>
              <button
                className={styles.buttonYes}
                onClick={() => deleteCouponLists(props.id)}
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

export default CouponDeletePopup;

