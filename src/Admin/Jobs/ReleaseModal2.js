import { useState } from "react";
import styles from "../../Validation/Alert.module.css";
import { useTranslation } from "react-i18next";
import Modal from "react-bootstrap/Modal";
import { MdCancel } from "react-icons/md";
import Loader from "../../Validation/LoadingSpinner";

function ReleaseModal({ releaseModal, onHide, onConfirm }) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal show={releaseModal.show} onHide={onHide}>
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("DELETE_TITLE")}</p>
            <span className={styles.alertCross}>
              <MdCancel onClick={onHide} />
            </span>
          </div>

          <div className={styles.devider}></div>
          <div className={styles.alertBodyInner}>
            <div className={styles.alertLabel}>
              <p>
                {t(
                  "Once this process is completed, the payment cannot be refunded. Do you want to continue?"
                )}
              </p>
            </div>

            <div className={styles.buttonContainer}>
              <button className={styles.buttonNo} onClick={onHide}>
                {t("NO")}
              </button>
              <button className={styles.buttonYes} onClick={onConfirm}>
                {t("YES")}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default ReleaseModal;
