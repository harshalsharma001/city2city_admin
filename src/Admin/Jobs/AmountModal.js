import { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "../Jobs/jobs.module.css";
import { useTranslation } from "react-i18next";
import Loader from "../../Validation/LoadingSpinner";
import "react-datepicker/dist/react-datepicker.css";
import { MdCancel } from "react-icons/md";
import { useForm } from "react-hook-form";

const AmountModal = ({
  amountModal,
  onCloseModal,
  onHandleSubmit,
  isLoading,
}) => {
  const { t } = useTranslation();
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  const [price, setPrice] = useState("");

  useEffect(() => {
    if (amountModal.price) {
      setValue("price", amountModal.price);
      setPrice(amountModal.price);
    }
  }, [amountModal.price]);

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    if (inputValue === "" || /^\d{0,6}(\.\d{0,2})?$/.test(inputValue)) {
      setValue("price", inputValue, { shouldValidate: true });
      setPrice(inputValue);
    }
  };

  const onSubmit = (data) => {
    onHandleSubmit(data);
  };

  const handleClose = () => {
    onCloseModal();
    setPrice("");
    setValue("price", "");
    reset();
  };

  return (
    <>
      <Modal
        show={amountModal.show}
        onHide={handleClose}
        // className="mmm"
        size="md"
        centered
      >
        {isLoading ? <Loader /> : ""}

        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>{t("Update Admin Price & Assign")} </Modal.Title>

            <MdCancel onClick={handleClose} />
          </Modal.Header>

          <Modal.Body>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <label style={{ marginBottom: "4px" }}>
                {t("Would you like to update the admin price?")}
              </label>
              <div className="SearchMainSec">
                {/* <div className="topSearch"> */}
                <Form.Control
                  type="text"
                  name="price"
                  {...register("price", {
                    required: {
                      value: true,
                      message: `${t("Please enter price")}`,
                    },
                  })}
                  value={price}
                  onChange={handleInputChange}
                  placeholder={`${t("Enter price")}`}
                />
              </div>
              {/* </div> */}
              {formState.errors.price && (
                <p
                  style={{
                    color: "red",
                    mb: "1",
                  }}
                >
                  {t(formState.errors.price.message)}
                </p>
              )}

              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <Button type="submit">{t("Submit")}</Button>
              </div>
            </Form>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
};

export default AmountModal;
