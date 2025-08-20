import { useEffect, useState } from "react";
import styles from "./EditUser.module.css";
import { useForm } from "react-hook-form";
import { Button, Form, Modal } from "react-bootstrap";
import { MdCancel, MdVerified } from "react-icons/md";
import { sanitizeHtmlTags } from "../../Utils/sanitizeHtmlTags";
import SwiftVanApi from "../../helpers/Api";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import Loader from "../../Validation/LoadingSpinner";
import profile from "../../Assests/Images/logo.png";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { AiFillCamera } from "react-icons/ai";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";

export default function EditUser({ editModal, setEditModal, getUserList }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);
  const [isLoading, setIsLoading] = useState(false);

  const [phoneNo, setPhoneNo] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [profilePreview, setProfilePreview] = useState(profile);
  const [profileImage, setProfileImage] = useState("");
  const [isContactVerified, setIsContactVerified] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    control,
    clearErrors,
    reset,
  } = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    const response = editModal.item;
    if (!response) return;

    setValue("firstName", response && response ? response?.first_name : "");
    setValue("lastName", response && response ? response?.last_name : "");
    setValue("email", response && response ? response?.email : "");
    setDialCode(response?.dial_code ? response?.dial_code : "");
    setCountryCode(
      response && response?.country_code ? response?.country_code : ""
    );
    setPhoneNo(response?.phone_number ? response?.phone_number : "");
    setProfilePreview(
      response && response?.profile_image !== null
        ? response?.profile_image
        : profile
    );
    setIsContactVerified(response?.phone_number ? true : false);
  }, [editModal]);

  // disable space on key press input email field
  const onInputChange = (e) => {
    setValue(e.target.name, e.target.value.replace(/\s/g, "")); // this remove from all string
  };

  // disable space on key press input
  const handleKeyPress = (e, t) => {
    if (e.target.value == " ") setValue(e.target.name, e.target.value.trim());
  };

  const validateNumber = () => {
    if (!phoneNo) {
      return `${t("CONTACT_REQUIRED")}`;
    } else {
      const minPhoneNumberLength = 5;
      const maxPhoneNumberLength = 15;
      if (phoneNo.length < minPhoneNumberLength) {
        return `${t("PHONE_MINLENGTH")}`;
      }
      if (phoneNo.length > maxPhoneNumberLength) {
        return `${t("PHONE_MAXLENGTH")}`;
      }
      return true;
    }
  };

  const onClose = () => {
    setEditModal({ show: false, item: {} });
    reset();
    setProfileImage();
  };

  //----- function for select profile image-----
  function onImageChange(e) {
    if (e.target.files.length !== 0) {
      const file = e.target.files[0];
      const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      if (fileSizeInMB > 5) {
        Toster(t("File size should be less than 5 MB."), "error");
        return;
      }
      setProfilePreview(URL.createObjectURL(file));
      setProfileImage(file);
    }
  }

  const onSubmit = (data) => {
    if (!isContactVerified) {
      Toster(t("PLEASE_VERIFY_CONTACT"), "info");
      return;
    }

    const requestData = new FormData();

    requestData.append(
      "first_name",
      data ? data.firstName && data.firstName.trim() : ""
    );
    requestData.append(
      "last_name",
      data ? data.lastName && data.lastName.trim() : ""
    );
    requestData.append("email", data ? data.email && data.email.trim() : "");
    if (dialCode && !dialCode.includes("+")) {
      requestData.append("dial_code", `${dialCode}`);
    } else {
      requestData.append("dial_code", dialCode);
    }
    requestData.append("country_code", countryCode ? countryCode : "");
    requestData.append("phone_number", phoneNo ? phoneNo : "");
    requestData.append("profile_image", profileImage ? profileImage : "");

    setIsLoading(true);
    let res = SwiftVanApi.updateCustomerUser(
      authToken,
      requestData,
      editModal.item.id
    );
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("User updated successfully."), "success");
        setIsLoading(false);
        onClose();
        getUserList();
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

  const fetchContactInfo = () => {
    clearErrors("phoneNumber");

    setIsLoading(true);

    const postData = new FormData();
    postData.append("dial_code", `+${dialCode}`);
    postData.append("phone_number", phoneNo);

    const contactResponse = SwiftVanApi.verifyContactNumber(postData);
    contactResponse.then((response) => {
      const ResponseCode = STATUS_MSG[response?.data?.code];
      if (response?.code == STATUS_CODES.SUCCESS) {
        setIsContactVerified(true);
        setIsLoading(false);
      } else if (response.data.code == STATUS_CODES.SERVER_VALIDATION) {
        Toster(response.data.message, "error");
        setIsLoading(false);
      } else {
        Toster(t(ResponseCode), "error");
        setIsLoading(false);
      }
    });
  };

  return (
    <>
      <Modal show={editModal.show} onHide={onClose}>
        <div className="CouponPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>{t("Edit User")} </Modal.Title>
              <MdCancel onClick={onClose} />
            </Modal.Header>
            <Modal.Body>
              {isLoading && <Loader />}
              <Form onSubmit={handleSubmit(onSubmit)} className="formSection">
                <Form.Group className="mb-3">
                  <Form.Label>{t("FIRST_NAME")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("FIRSTNAME_TEXT")}`}
                    type="text"
                    {...register("firstName", {
                      onChange: (e) => handleKeyPress(e),
                      pattern: {
                        value: /^(?=.*[a-zA-Z0-9])[a-zA-Z0-9' -]+$/,
                        message: `${t("FIRSTNAME_SPECIALCHAR_NOT_ALLOWED")}`,
                      },
                      required: {
                        value: true,
                        message: `${t("FIRSTNAME_REQUIRED")}`,
                      },
                      minLength: {
                        value: 2,
                        message: `${t("FIRSTNAME_MINLENGTH")}`,
                      },
                      maxLength: {
                        value: 50,
                        message: `${t("FIRSTNAME_MAXLENGTH")}`,
                      },
                      ...sanitizeHtmlTags(),
                    })}
                  />
                  {errors.firstName && (
                    <span className={styles.errorMsg}>
                      {errors.firstName.message}
                    </span>
                  )}
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t("LAST_NAME")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("LASTNAME_TEXT")}`}
                    type="text"
                    {...register("lastName", {
                      onChange: (e) => handleKeyPress(e),
                      pattern: {
                        value: /^(?=.*[a-zA-Z0-9])[a-zA-Z0-9' -]+$/,
                        message: `${t("LASTNAME_SPECIALCHAR_NOT_ALLOWED")}`,
                      },
                      required: {
                        value: true,
                        message: `${t("LASTNAME_REQUIRED")}`,
                      },
                      minLength: {
                        value: 2,
                        message: `${t("LASTNAME_MINLENGTH")}`,
                      },
                      maxLength: {
                        value: 50,
                        message: `${t("LASTNAME_MAXLENGTH")}`,
                      },
                      ...sanitizeHtmlTags(),
                    })}
                  />
                  {errors.lastName && (
                    <span className={styles.errorMsg}>
                      {errors.lastName.message}
                    </span>
                  )}
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t("EMAIL")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("EMAIL_TEXT")}`}
                    type="text"
                    {...register("email", {
                      onChange: (e) => onInputChange(e),
                      pattern: {
                        value: /^[a-zA-Z0-9.]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: `${t("EMAIL_INVALID")}`,
                      },
                      minLength: {
                        value: 5,
                        message: `${t("EMAIL_MINLENGTH")}`,
                      },
                      maxLength: {
                        value: 50,
                        message: `${t("EMAIL_MAXLENGTH")}`,
                      },
                      ...sanitizeHtmlTags(),
                      required: {
                        value: true,
                        message: `${t("EMAIL_REQUIRED")}`,
                      },
                    })}
                  />
                  {errors.email && (
                    <span className={styles.errorMsg}>
                      {errors.email.message}
                    </span>
                  )}
                </Form.Group>
                <Form.Group className="mb-3 phoneInputSet setIconPassword">
                  <Form.Label>{t("CONTACT")}</Form.Label>
                  <Controller
                    control={control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <PhoneInput
                        placeholder={`${t("CONTACT_TEXT")}`}
                        country={"gb"}
                        countryCodeEditable={false}
                        value={dialCode?.toString() + phoneNo?.toString()}
                        enableLongNumbers={false}
                        onChange={(value, country) => {
                          let dialCode = country.dialCode;
                          let phone = value.slice(
                            dialCode.length,
                            value.length
                          );
                          setCountryCode(country.countryCode);
                          setDialCode(dialCode);
                          setPhoneNo(phone);
                          field.onChange(value);
                          clearErrors("phoneNumber");
                          setIsContactVerified(false);
                        }}
                      />
                    )}
                    rules={{ validate: validateNumber }}
                  />
                  {errors.phoneNumber && (
                    <span className={styles.errorMsg}>
                      {errors.phoneNumber.message}
                    </span>
                  )}

                  {phoneNo.length > 4 && (
                    <div className={styles.rightBtnPhone}>
                      {!isContactVerified ? (
                        <Button onClick={() => fetchContactInfo()}>
                          Verify
                        </Button>
                      ) : (
                        <MdVerified color="green" style={{ height: "20px" }} />
                      )}
                    </div>
                  )}
                </Form.Group>
                <div className={styles.uploadSection}>
                  <div className={styles.uploadProfile}>
                    <div className={styles.profileImg}>
                      <img src={profilePreview} alt="profile" />
                    </div>
                    <div className={styles.profileInput}>
                      <input
                        accept="image/*"
                        className="inputfile hideDiv"
                        id="file-1"
                        name="profileImage"
                        type="file"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          onImageChange(e);
                        }}
                      />
                      <label htmlFor="file-1" className={styles.uploadPic}>
                        <AiFillCamera />
                      </label>
                    </div>
                  </div>
                </div>
                <div className={`${styles.updateBtnSpace}`}>
                  <button type="submit">{t("UPDATE")}</button>
                </div>
              </Form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
}
