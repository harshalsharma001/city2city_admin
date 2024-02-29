import styles from "../../authComponent/ForgotPassword/ForgotPassword.module.css";
import { useTranslation } from "react-i18next";
// import backgroundImage from "../../assets/Images/forgotBg.png";
import lock from "../../Assests/Images/lock.png";
import { Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

//---------function for forgot password----------
function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();


  return (
    <div className="main">
      <div className={styles.loginMain}>
        <Container>
          <div className={styles.formBlock}>
            <div className={styles.logoImage}>
              <img src={lock} alt="logo-image" />
            </div>
            <div className={styles.forgotText}>
              <h3>{t("FORGOT_PASSWORD_PAGE")}</h3>
              <p>{t("FORGOT_TEXT")}</p>
            </div>
            <Form className=" formTopSpace">
            <Form.Group className="formSection ">
                    <Form.Label>{t("EMAIL")}</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder={`${t("Enter_Email")}`}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid"></Form.Control.Feedback>
                  </Form.Group>
           

              <div className={styles.buttonControls}>
                <button type="button"  onClick={() => navigate("/")} className={styles.leftButton}>
                  {t("CANCEL")}
                </button>
                <button type="submit" onClick={() => navigate("/reset-password")} className={styles.rightButton}>
                  {t("RESET")}
                </button>
              </div>
            </Form>
          </div>
        </Container>
      </div>
    </div>
  );
}
export default ForgotPassword;
