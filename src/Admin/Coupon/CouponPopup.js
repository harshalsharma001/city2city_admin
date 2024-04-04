import React, { useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "./Coupon.module.css";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Validation } from "../../Validation/Validation";
import Loader from "../../Validation/LoadingSpinner";
import { AiOutlinePercentage } from "react-icons/ai";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdCancel, MdOutlineDateRange } from "react-icons/md";

const CouponPopup = ({
  couponPopupShow,
  CouponPopupHandleClose,
  isUpdate,
  couponUpdate,
}) => {
  const { t } = useTranslation();

  const [startDate, setStartDate] = useState(new Date());

  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, setValue, formState, reset, clearErrors } =
    useForm({
      mode: "onChange",
    });

  const onSubmit = (data) => {
    isUpdate === true ? updateApi(data) : createApi(data);
  };

  const createApi = (data) => {};

  const updateApi = (data) => {};

  return (
    <>
      {isLoading ? <Loader /> : ""}
      <Modal show={couponPopupShow} onHide={CouponPopupHandleClose}>
        <div className="CouponPopupMain">
          <div className="addVanPopupMain">
            <Modal.Header>
              {couponUpdate && couponUpdate.id ? (
                <Modal.Title>{t("UPDATE_COUPON")} </Modal.Title>
              ) : (
                <Modal.Title>{t("ADD_COUPON")} </Modal.Title>
              )}
              <MdCancel onClick={CouponPopupHandleClose} />
            </Modal.Header>

            <Modal.Body>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("TITLE")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="CouponTitle"
                        {...register("CouponTitle", Validation.CouponTitle)}
                        onChange={(e) => {
                          setValue("CouponTitle", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                        placeholder={t("ENTER_TITLE")}
                        autoComplete="off"
                      />
                      {formState.errors.CouponTitle && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.CouponTitle.message)}
                        </p>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("CODE")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="CouponCode"
                        {...register("CouponCode", Validation.CouponCode)}
                        onChange={(e) => {
                          setValue("CouponCode", e.target.value, {
                            shouldValidate: true,
                          });
                        }}
                        placeholder={t("ENTER_CODE")}
                        autoComplete="off"
                      />
                      {formState.errors.CouponCode && (
                        <p style={{ color: "red", mb: 1 }}>
                          {t(formState.errors.CouponCode.message)}
                        </p>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("DISCOUNT")}</Form.Label>
                      <div style={{ display: "flex", position: "relative" }}>
                        <div style={{ width: "100%" }}>
                          <Form.Control
                            type="text"
                            name="CouponDiscount"
                            {...register(
                              "CouponDiscount",
                              Validation.CouponDiscount
                            )}
                            onChange={(e) => {
                              setValue("CouponDiscount", e.target.value, {
                                shouldValidate: true,
                              });
                            }}
                            placeholder={t("ENTER_DISCOUNT")}
                            autoComplete="off"
                          />
                          {formState.errors.CouponDiscount && (
                            <p style={{ color: "red", mb: 1 }}>
                              {t(formState.errors.CouponDiscount.message)}
                            </p>
                          )}
                        </div>

                        <div className={Styles.minTimeInput}>
                          <div className={Styles.CategoryDevider}></div>
                          <div className={Styles.SelectDuration}>
                            <div className={Styles.SelectDurationInner}>
                              <AiOutlinePercentage />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Form.Group>
                  </Col>
                  <Col style={{ marginBottom: "12px" }} lg={12}>
                    <Form.Group className="popupInput">
                      <Form.Label>{t("VALID_DATE_TITLE")}</Form.Label>
                      <div className="dateMinDiv">
                        <DatePicker
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          dateFormat="dd/MM/yyyy"
                          placeholderText={t("SELECT_VALID_DATE_PLA")}
                        />
                        <MdOutlineDateRange className={Styles.date} />
                      </div>
                    </Form.Group>
                  </Col>
                </Row>

                <div className={Styles.AddVanBtn}>
                  {couponUpdate && couponUpdate.id ? (
                    <button type="submit">{t("UPDATE_COUPON")}</button>
                  ) : (
                    <button type="submit">{t("ADD_COUPON")}</button>
                  )}
                </div>
              </Form>
            </Modal.Body>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CouponPopup;
