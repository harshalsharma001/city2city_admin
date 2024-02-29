import styles from "../ResetPassword/ResetPassword.module.css";
import { useTranslation } from "react-i18next";
import { Container, Form } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useRef, useState } from "react";
import OtpInput from "react-otp-input";
import lock from "../../Assests/Images/key.png";

import { useLocation, useNavigate } from "react-router-dom";

//---------function for reset password----------
function ResetPassword() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const {
    control,
    formState: { errors },
  } = useForm();

  const [passwordShow, setPasswordShow] = useState(false);
  const [confirmPassShow, setConfirmPassShow] = useState(false);

  return (
    <div className="main">
           <div className={styles.loginMain}>
        <Container>
          <div className={styles.formBlock}>
            <div className={styles.resetImage}>
              <img src={lock} alt="logo-image" />
            </div>
            <div className={styles.resetText}>
              <h3>{t("NEW_PASSWORD")}</h3>
            </div>

            <Form className="formSection formTopSpace">
             
              <div className="otpInput">
                <Controller
          
                  name="otp"
                  type="password"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: `${t("OTP_REQUIRED")}`,
                    minLength: {
                      value: 4,
                      message: `${t("DIGIT_REQUIRED")}`,
                    },
                  }}
                  render={({ field }) => (
                    <OtpInput
                      inputStyle="inputStyle"
                      numInputs={4}
                      isInputNum

                  
                      shouldAutoFocus={field.value.length < 4} // Only autofocus if less than 4 digits
                      renderInput={(props, index) => (
                        <input
                          className="otpInput_inner"
                          {...props}
                          // onKeyDown={(e) => {
                          //     // Allow only digits (0 to 9) and the backspace key
                          //     if (!((e.key >= '0' && e.key <= '9') || e.key === 'Backspace')) {
                          //         e.preventDefault();
                          //     }
                          // }}
                        />
                      )}
                      onChange={(value) => {
                        let numbers = /^[0-9]+$/;
                        if (value.match(numbers) || value === "") {
                          field.onChange(value);
                        } else {
                          return false;
                        }
                      }}
                    />
                  )}
                />
              </div>

              <div className="otpError">
                {errors.otp && (
                  <span className="errorMsg">{errors.otp.message}</span>
                )}
              </div>

              <Form.Group className="mb-3 setIconPassword">
                <Form.Label>{t("PASSWORD")}</Form.Label>
                <Form.Control
                  placeholder={`${t("PASSWORD_TEXT")}`}
                  type={passwordShow ? "text" : "password"}
                  autoComplete="new-password"
                />

                {errors.password && (
                  <span className="errorMsg">{errors.password.message}</span>
                )}

                <div className="passwordicon">
                  {passwordShow ? (
                    <FaRegEye
                      className="icon"
                      onClick={() => setPasswordShow(!passwordShow)}
                    />
                  ) : (
                    <FaRegEyeSlash
                      className="icon"
                      onClick={() => setPasswordShow(!passwordShow)}
                    />
                  )}
                </div>
              </Form.Group>
              <Form.Group className="mb-3 setIconPassword">
                <Form.Label>{t("CONFIRM_PASSWORD")}</Form.Label>
                <Form.Control
                  placeholder={`${t("CONFIRM_PASS_TEXT")}`}
                  type={confirmPassShow ? "text" : "password"}
                  autoComplete="new-password"
                />

                {errors.confirmPassword && (
                  <span className="errorMsg">
                    {errors.confirmPassword.message}
                  </span>
                )}

                <div className="passwordicon">
                  {confirmPassShow ? (
                    <FaRegEye
                      className="icon"
                      onClick={() => setConfirmPassShow(!confirmPassShow)}
                    />
                  ) : (
                    <FaRegEyeSlash
                      className="icon"
                      onClick={() => setConfirmPassShow(!confirmPassShow)}
                    />
                  )}
                </div>
              </Form.Group>
              <div className={styles.loginBtn}>
                <button type="submit">{t("SUBMIT")}</button>
              </div>
            </Form>
          </div>
        </Container>
      </div>
    </div>
  );
}
export default ResetPassword;
