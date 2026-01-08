import { useEffect, useState } from "react";
import styles from "../User/EditUser.module.css";
import { useForm } from "react-hook-form";
import { Form, Modal } from "react-bootstrap";
import { MdCancel } from "react-icons/md";
import SwiftVanApi from "../../helpers/Api";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import Loader from "../../Validation/LoadingSpinner";
import { useTranslation } from "react-i18next";

export default function CommissionModal({
  commissionModal,
  setCommissionModal,
  getDriverList,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.user.userToken);
  const [isLoading, setIsLoading] = useState(false);
  const [commissionInput, setCommissionInput] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    const response = commissionModal.item;
    if (!response) return;

    setValue("CommissionRate", commissionModal.driverCommission);
    setCommissionInput(commissionModal.driverCommission);
  }, [commissionModal]);

  const onClose = () => {
    setCommissionModal({ show: false, item: {} });
    reset();
  };

  const onSubmit = (data) => {
    setIsLoading(true);
    const requestData = new FormData();

    requestData.append("commission", commissionInput);

    let res = SwiftVanApi.setDriverCommission(
      authToken,
      commissionModal.item.id,
      requestData
    );
    res.then((data) => {
      const msg = data && data.data && data.data.message;
      const ResponseCode = STATUS_MSG[data && data.data && data.data.code];
      if (data && data.code === STATUS_CODES.SUCCESS) {
        Toster(t("Commission updated successfully."), "success");
        setIsLoading(false);
        onClose();
        getDriverList();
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

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue == "" || (/^\d+$/.test(inputValue) && inputValue <= 99)) {
      setValue("CommissionRate", inputValue, { shouldValidate: true });
      setCommissionInput(inputValue);
    }
  };

  return (
    <>
      <Modal show={commissionModal.show} onHide={onClose}>
        <div className="CouponPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              <Modal.Title>{t("Set Commission")} </Modal.Title>
              <MdCancel onClick={onClose} />
            </Modal.Header>
            <Modal.Body>
              {isLoading && <Loader />}
              <Form onSubmit={handleSubmit(onSubmit)} className="formSection">
                <Form.Group className="popupInput commissionPersentSign">
                  <Form.Label>{t("COMMISSION_RATE")} (%)</Form.Label>
                  <div style={{ display: "flex", position: "relative" }}>
                    <div style={{ width: "100%" }}>
                      <Form.Control
                        type="text"
                        name="CommissionRate"
                        {...register("CommissionRate", {
                          required: {
                            value: true,
                            message: `${t("COMMISSION_RATE_INPUT")}`,
                          },
                        })}
                        value={commissionInput}
                        onChange={handleInputChange}
                        placeholder={`${t("ENTER_COMMISSION")}`}
                        min={1}
                        max={99}
                      />

                      {errors.CommissionRate && (
                        <p
                          style={{
                            color: "red",
                            mb: "1",
                          }}
                        >
                          {t(errors.CommissionRate.message)}
                        </p>
                      )}
                    </div>
                  </div>
                </Form.Group>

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
