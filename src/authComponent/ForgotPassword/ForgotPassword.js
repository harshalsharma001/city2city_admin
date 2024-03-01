import styles from "../../authComponent/ForgotPassword/ForgotPassword.module.css";
import { useTranslation } from "react-i18next";
// import backgroundImage from "../../assets/Images/forgotBg.png";
import lock from "../../Assests/Images/lock.png";
import { Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "../../Utils/Toster";
import { useForm } from "react-hook-form";
import  SwiftVanApi from "../../helpers/Api";
import Loader from "../../Validation/LoadingSpinner"
import { Validation } from "../../Validation/Validation";



//---------function for forgot password----------
function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetData, setResetData] = useState({ email: "", token: "" });
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });


  const handelSubmit = (data) => {
    if (data) {
      var email = data.email;
      setIsLoading(true);
      const response = SwiftVanApi.forgotPassword(data);
      response.then((data) => {
        setResetData({ email, token: data.data.token });
        setIsLoading(false);
        if (data.code === 200) {
          setShowReset(true);
          toast.success("Reset code send successfully!", {
            autoClose: 2000,
          });
        } else if (data.data.code === 112) {
          toast.error("Account not found, please enter the correct email!", {
            autoClose: 2000,
          });
        } else if (data.data.code === 123) {
          toast.error("Failed to send email!", {
            autoClose: 2000,
          });
        }
      });
      response.catch((err) => {
        setIsLoading(false);
      });
      setValue("email", "");
    }
  };

  // const closeClick = () => {
  //   handleClose();
  //   reset();
  // };


  return (
    <>
    <div className="main">
      <div className={styles.loginMain}>
        <Container>
          <div className={styles.formBlock}>
            <div className={styles.logoImage}>
              <img src={lock} alt="" />
            </div>
            <div className={styles.forgotText}>
              <h3>{t("FORGOT_PASSWORD_PAGE")}</h3>
              <p>{t("FORGOT_TEXT")}</p>
            </div>
            <Form className=" formTopSpace" onSubmit={handleSubmit(handelSubmit)}>
            <Form.Group className="formSection ">
                    <Form.Label>{t("EMAIL")}</Form.Label>
                    <Form.Control
                      {...register("email", Validation.email)}
                      isInvalid={!!formState.errors.email}
                      type="text"
                      placeholder={`${t("Enter_Email")}`}
                      autoComplete="off"
                      onChange={(e) => {
                        setValue("email", e.target.value.replace(/\s/g, ""), {
                          shouldValidate: true,
                        });
                      }}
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
     {isLoading && <Loader />}
     </>
  );
}
export default ForgotPassword;
