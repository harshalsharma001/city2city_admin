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
import {
  ErrorCoTutorialVideoDelete,
  TUTORIAL_TYPE,
} from "../../Utils/Constant";

function TutorialDeletePopup(props) {
  const { userToken } = useSelector((state) => state.user);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const deleteTutorial = () => {
    var PostData = new FormData();
    PostData.append("type", TUTORIAL_TYPE.DELETE);
    PostData.append("tutorial_id", props.tutorialId);
    PostData.append("vid_id", props.videoId);

    setIsLoading(true);
    let res = SwiftVanApi.postTutorialData(userToken, PostData);
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("DELETE_VIDEO_TUTORIAL_SUCCESSFULLY"), "success");
        props.tutorialDeletePopupHandleClose();
        props.TutorialList();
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
        } else if (
          data &&
          data.data &&
          data.data.code === ErrorCoTutorialVideoDelete
        ) {
          Toster(t("TUTORIAL_VIDEO_ADD_ERROR_CODE"), "error");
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
        show={props.tutorialDeletePopupShow}
        onHide={props.tutorialDeletePopupHandleClose}
      >
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={props.tutorialDeletePopupHandleClose} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>{t("ARE_YOU_SURE_REMOVE_TUTORIAL_VIDEO")}</p>
            </div>

            <div className={styles.buttonContainer}>
              <button
                className={styles.buttonNo}
                onClick={props.tutorialDeletePopupHandleClose}
              >
                {t("NO")}
              </button>
              <button className={styles.buttonYes} onClick={deleteTutorial}>
                {t("YES")}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default TutorialDeletePopup;
