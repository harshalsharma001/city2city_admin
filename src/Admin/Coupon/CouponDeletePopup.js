import React from 'react'
import Modal from "react-bootstrap/Modal";
import styles from "../../Validation/Alert.module.css";
import { MdCancel } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import Loader from "../../Validation/LoadingSpinner";
import { useDispatch, useSelector } from 'react-redux';
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import SwiftVanApi from '../../helpers/Api';

function CouponDeletePopup(props) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const authToken = useSelector((state) => state.user.userToken);
  const dispatch = useDispatch();


  const deleteCouponLists = (id) => {
    setIsLoading(true);
    let res = SwiftVanApi.deleteCoupon(authToken, id);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        setIsLoading(false);
        Toster(t("DELETE_COUPON_SUCCESSFULLY"), "success");
        props.CouponDeleteHandleClose();
        props.CouponDataList();
         const SuccessCode = STATUS_MSG[data && data.code];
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

