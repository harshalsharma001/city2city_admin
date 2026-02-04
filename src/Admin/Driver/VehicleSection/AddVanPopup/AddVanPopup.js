import Modal from "react-bootstrap/Modal";
import { MdCancel } from "react-icons/md";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Button, Form } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import { TiArrowSortedDown } from "react-icons/ti";
import { CiCamera } from "react-icons/ci";
import { RiUploadCloud2Line } from "react-icons/ri";
import styles from "./AddVanPopup.module.css";
import SublyApi from "../../../../helpers/Api";
import { useNavigate, useParams } from "react-router-dom";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { DesktopDatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { sanitizeHtmlTags } from "../../../../Validation/Validation";
import Loader from "../../../../Validation/LoadingSpinner";
import { STATUS_MSG } from "../../../../Utils/StatusMsg";
import { STATUS_CODES } from "../../../../Utils/StatusCode";
import Toster from "../../../../Utils/Toster";
import { userLogoutClear } from "../../../../Redux/Slices/userSlice";
import VehicletColorModal from "./VehicleColor";
import VehicleTypeModal from "./Vehicletype";

//---------function for add and edit van popup modal---------
function AddVanPopup({
  showVanModal,
  setShowVanModal,
  isUpdate,
  vanList,
  getDriverDetails,
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [vehiclePreview, setVehiclePreview] = useState("");
  const [vehicleImage, setVehicleImage] = useState("");
  const [vehicleColorModal, setVehicleColorModal] = useState(false);
  const [selectVehicleColor, setSelectVehicleColor] = useState("");
  const [vehicleTypeModal, setVehicleTypeModal] = useState(false);
  const [selectVehicle, setSelectVehicle] = useState("");
  const [loader, setLoader] = useState(false);
  const { userToken } = useSelector((state) => state.user);
  const [selectedYear, setSelectedYear] = useState(null);
  const [formatedDate, setFormatedDate] = useState("");
  const [vehicleData, setVehicleData] = useState(null);

  const currentDate = new Date();
  const maxDate = new Date(currentDate); // Create a new date object based on the current date
  // maxDate.setFullYear(currentDate.getFullYear() + 1);
  maxDate.setFullYear(currentDate.getFullYear());

  // function handle date change
  const handleDateChange = (date) => {
    setSelectedYear(date);
    if (date) {
      const formattedYear = dayjs(date).format("YYYY");

      setFormatedDate(formattedYear);
    } else {
      setFormatedDate("");
    }
  };

  // function for apply validation in year field
  const validateYear = () => {
    if (!formatedDate) {
      return `${t("VEHICLE_YEAR_REQUIRED")}.`;
    }
    return true;
  };

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm();

  // disable space on key press input
  const handleKeyPress = (e, t) => {
    if (e.target.value == " ") setValue(e.target.name, e.target.value.trim());
  };

  // function for apply validation in image field
  const validateImage = () => {
    if (!vehiclePreview) {
      return `${t("VEHICLE_PHOTO_REQUIRED")}`;
    }
    return true;
  };

  //----- function for Upload image-----
  function onImageChange(e) {
    if (e.target.files.length !== 0) {
      const file = e.target.files[0];
      const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      if (fileSizeInMB > 5) {
        Toster(t("FILE_SIZE_LARGE"), "error");
        return;
      }
      setVehiclePreview(URL.createObjectURL(e.target.files[0]));
      setVehicleImage(e.target.files[0]);
    }
  }

  //----- function for remove image-----
  function onImageRemove() {
    setVehiclePreview("");
    setVehicleImage("");
  }

  useEffect(() => {
    if (isUpdate === false) {
      reset();
      clearErrors();
      setVehiclePreview("");
      setVehicleImage("");
      setSelectVehicle("");
      setSelectVehicleColor("");
      setSelectedYear("");
      setFormatedDate("");
      setVehicleData("");
    }
  }, [showVanModal]);

  useEffect(() => {
    reset();
    if (Object.keys(vanList).length > 0) {
      setValue(
        "LicencePlateNumber",
        vanList ? vanList.licence_plate_number : "",
      );
      setValue(
        "vehicleDescription",
        vanList && vanList.vehicle_description
          ? vanList.vehicle_description.charAt(0).toUpperCase() +
              vanList.vehicle_description.slice(1).toLowerCase()
          : "",
      );
      setVehiclePreview(vanList ? vanList && vanList.vehicle_image : "");
      setValue("vanType", (vanList && vanList.vehicle_type_name) || "");
      setSelectVehicle({
        id: (vanList && vanList.vehicle_type_id) || "",
        vehicle_name: (vanList && vanList.vehicle_type_name) || "",
      });
      setValue("vehicleColor", (vanList && vanList.colour_name) || "");
      setSelectVehicleColor({
        id: (vanList && vanList.colour_id) || "",
        vehicle_name: (vanList && vanList.colour_name) || "",
      });
      setFormatedDate((vanList.vehicle_year && vanList.vehicle_year) || "");
      // setVehicleData(vanList && JSON.parse(vanList?.vehicle_infos_json));
      setVehicleData(vanList && vanList?.vehicle_infos_json);
    } else {
      setVehiclePreview("");
      setVehicleImage("");
      reset();
      clearErrors();
      setSelectVehicle("");
      setSelectVehicleColor("");
      setSelectedYear("");
      setFormatedDate("");
      setVehicleData("");
    }
  }, [vanList, showVanModal]);

  // --------function for submit add van/edit van api calling--------
  const onSubmit = (formdata) => {
    if (!vehicleData) {
      Toster(t("Please find vehicle info first."), "error");
      return;
    }

    {
      isUpdate === true ? updateApi(formdata) : createApi(formdata);
    }
  };

  //----- function for edit van-----
  const updateApi = async (formdata) => {
    setLoader(true);
    let requestData = new FormData();
    requestData.append("driver_vehicle_id", vanList ? vanList.id : "");
    requestData.append(
      "licence_plate_number",
      formdata
        ? formdata.LicencePlateNumber && formdata.LicencePlateNumber.trim()
        : "",
    );
    requestData.append(
      "vehicle_type_id",
      selectVehicle ? selectVehicle && selectVehicle.id : "",
    );
    requestData.append(
      "vehicle_colour_id",
      selectVehicleColor ? selectVehicleColor && selectVehicleColor.id : "",
    );
    requestData.append(
      "vehicle_description",
      formdata
        ? formdata.vehicleDescription && formdata.vehicleDescription.trim()
        : "",
    );
    requestData.append("vehicle_year", formatedDate ? formatedDate : "");

    requestData.append("vehicle_image", vehicleImage ? vehicleImage : "");

    requestData.append(
      "vehicle_infos_json",
      vehicleData ? JSON.stringify(vehicleData) : "",
    );
    await SublyApi.addDriverVehicle(id, requestData, userToken).then(
      (response) => {
        const msg = response && response.data && response.data.message;
        const ResponseCode =
          STATUS_MSG[response && response.data && response.data.code];
        if (response && response.code === STATUS_CODES.SUCCESS) {
          setLoader(false);
          setShowVanModal(false);
          Toster(t("UPDATE_VAN"), "success");
          getDriverDetails();
        } else if (
          response &&
          response.data &&
          response.data.code === STATUS_CODES.INVALID_TOKEN
        ) {
          setLoader(false);
          dispatch(userLogoutClear());
          navigate("/driver-login");
        } else {
          setLoader(false);
          if (
            response &&
            response.data &&
            response.data.code === STATUS_CODES.SERVER_VALIDATION
          ) {
            Toster(msg, "error");
          } else {
            Toster(t(ResponseCode), "error");
          }
        }
      },
    );
  };

  //----- function for add van-----
  const createApi = async (formdata) => {
    setLoader(true);
    let requestData = new FormData();
    requestData.append(
      "licence_plate_number",
      formdata
        ? formdata.LicencePlateNumber && formdata.LicencePlateNumber.trim()
        : "",
    );
    requestData.append(
      "vehicle_type_id",
      selectVehicle ? selectVehicle && selectVehicle.id : "",
    );
    requestData.append(
      "vehicle_colour_id",
      selectVehicleColor ? selectVehicleColor && selectVehicleColor.id : "",
    );
    requestData.append(
      "vehicle_description",
      formdata
        ? formdata.vehicleDescription && formdata.vehicleDescription.trim()
        : "",
    );
    requestData.append("vehicle_year", formatedDate ? formatedDate : "");
    requestData.append("vehicle_image", vehicleImage ? vehicleImage : "");
    requestData.append(
      "vehicle_infos_json",
      vehicleData ? JSON.stringify(vehicleData) : "",
    );
    await SublyApi.addDriverVehicle(id, requestData, userToken).then(
      (response) => {
        const msg = response && response.data && response.data.message;
        const ResponseCode =
          STATUS_MSG[response && response.data && response.data.code];
        if (response && response.code === STATUS_CODES.SUCCESS) {
          setLoader(false);
          setShowVanModal(false);
          Toster(t("ADD_VAN_SUCCESS"), "success");
          setVehicleData(null); // clear previous result
          getDriverDetails();
        } else if (
          response &&
          response.data &&
          response.data.code === STATUS_CODES.INVALID_TOKEN
        ) {
          setLoader(false);
          dispatch(userLogoutClear());
          navigate("/driver-login");
        } else {
          setLoader(false);
          if (
            response &&
            response.data &&
            response.data.code === STATUS_CODES.SERVER_VALIDATION
          ) {
            Toster(msg, "error");
          } else {
            Toster(t(ResponseCode), "error");
          }
        }
      },
    );
  };

  const fetchVehicleInfo = () => {
    // Check vehicle existence
    const registration_number = watch("LicencePlateNumber");
    if (
      !registration_number ||
      registration_number.length < 2 ||
      !/^(?=.*[a-zA-Z])(?=.*\d).+$/.test(registration_number)
    ) {
      return;
    }

    setLoader(true);
    const emailResponse = SublyApi.fetchVehicleInformation(registration_number);
    emailResponse.then((response) => {
      const ResponseCode = STATUS_MSG[response?.data?.code];
      if (response?.code == STATUS_CODES.SUCCESS) {
        setVehicleData(response?.data);
        setLoader(false);
      } else if (response.data.code == STATUS_CODES.SERVER_VALIDATION) {
        Toster(response.data.message, "error");
        setLoader(false);
      } else {
        Toster(t(ResponseCode), "error");
        setLoader(false);
      }
    });
  };

  return (
    <>
      <div
        className="modal show"
        style={{ display: "block", position: "initial" }}
      >
        <Modal
          show={showVanModal}
          onHide={() => {
            setShowVanModal(false);
            setVehicleData(null); // clear previous result
          }}
          className="colorModal"
          backdrop="static"
        >
          <Modal.Header>
            <div className={styles.modalHeader}>
              {vanList && vanList.vehicle_type_id ? (
                <h4>{t("UPDATE_VAN_TEXT")}</h4>
              ) : (
                <h4>{t("ADD_VAN")}</h4>
              )}
              <MdCancel
                onClick={() => {
                  setShowVanModal(false);
                  setVehicleData(null); // clear previous result
                }}
              />
            </div>
          </Modal.Header>

          <Modal.Body>
            <>
              {loader && <Loader />}
              <Form
                onSubmit={handleSubmit(onSubmit)}
                className="formSection"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                  }
                }}
              >
                <Form.Group className="mb-3 setIconPassword">
                  <Form.Label>{t("LICENSE_PLATE_NUMBER")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("ENTER_LICENSE")}`}
                    type="text"
                    {...register("LicencePlateNumber", {
                      onChange: (e) => {
                        handleKeyPress(e);
                        setVehicleData(null); // clear previous result
                      },
                      required: {
                        value: true,
                        message: `${t("LICENSE_REQUIRED")}`,
                      },
                      minLength: {
                        value: 2,
                        message: `${t("LICENSE_MINLENGTH")}`,
                      },
                      maxLength: {
                        value: 50,
                        message: `${t("LICENSE_MAXLENGTH")}`,
                      },
                      pattern: {
                        value: /^(?=.*[a-zA-Z])(?=.*\d).+$/,
                        message: `${t("LICENSE_PATTERN_MATCH")}`,
                      },
                      ...sanitizeHtmlTags(),
                    })}
                  />
                  {errors.LicencePlateNumber && (
                    <span className="validateError">
                      {errors.LicencePlateNumber.message}
                    </span>
                  )}
                  <div className={styles.rightBtnVehicle}>
                    <Button onClick={() => fetchVehicleInfo()}>
                      Find Vehicle
                    </Button>
                  </div>
                </Form.Group>

                <div>
                  {vehicleData && (
                    <div className={styles.vehicleSection}>
                      <div>
                        Registration Number :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.registrationNumber}
                        </span>
                      </div>
                      <div>
                        Manufacturer :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.make}
                        </span>
                      </div>
                      <div>
                        Colour :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.colour}
                        </span>
                      </div>
                      <div>
                        Year :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.yearOfManufacture}
                        </span>
                      </div>
                      <div>
                        Fuel type :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.fuelType}
                        </span>
                      </div>
                      <div>
                        Engine size :{" "}
                        <span className={styles.vehicleValue}>
                          {vehicleData.engineCapacity}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <Form.Group className="mb-3 setIconPassword">
                  <Form.Label>{t("VEHICLE_CATEGORY")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("SELECT_VEHICLE")}`}
                    type="text"
                    readOnly
                    onClick={() => setVehicleTypeModal(true)}
                    {...register("vanType", {
                      onChange: (e) => handleKeyPress(e),
                      required: {
                        value: true,
                        message: `${t("VAN_REQUIRED")}`,
                      },
                    })}
                  />
                  {errors.vanType && (
                    <span className="validateError">
                      {errors.vanType.message}
                    </span>
                  )}
                  <div className={styles.downiconicon}>
                    <TiArrowSortedDown
                      onClick={() => setVehicleTypeModal(true)}
                    />
                  </div>
                </Form.Group>
                {/* <Form.Group className="mb-3 setIconPassword">
                  <Form.Label>{t("COLOR_VEHICLE")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("SELECT_COLOR")}`}
                    type="text"
                    readOnly
                    onClick={() => setVehicleColorModal(true)}
                    {...register("vehicleColor", {
                      onChange: (e) => handleKeyPress(e),
                      required: {
                        value: true,
                        message: `${t("COLOR_REQUIRED")}`,
                      },
                    })}
                  />
                  {errors.vehicleColor && (
                    <span className="validateError">
                      {errors.vehicleColor.message}
                    </span>
                  )}
                  <div className={styles.downiconicon}>
                    <TiArrowSortedDown
                      onClick={() => setVehicleColorModal(true)}
                    />
                  </div>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t("VEHICLE_YEAR")}</Form.Label>
                  <Controller
                    control={control}
                    name="vehicleYear"
                    render={({ field }) => (
                      // <div className="muiDatepicker">
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DesktopDatePicker
                          defaultValue={dayjs(
                            `${vanList && vanList.vehicle_year}`
                          )}
                          className="muiDatepicker muiYearSelection"
                          views={["year"]}
                          maxDate={dayjs(maxDate)}
                          onChange={handleDateChange}
                          renderInput={(params) => <input {...params} />}
                        />
                      </LocalizationProvider>
                      // </div>
                    )}
                    rules={{ validate: validateYear }}
                  />
                  {!selectedYear && errors.vehicleYear && (
                    <span className="validateError">
                      {errors.vehicleYear.message}
                    </span>
                  )}
                </Form.Group> */}

                <Form.Group className="mb-3">
                  <div className={styles.uploadSection}>
                    <h4>{t("VEHICLE_PHOTO")}</h4>
                    <div className={styles.uploadImage}>
                      <Controller
                        control={control}
                        name="vehicleImage"
                        render={({ field }) => (
                          <input
                            id="uploadImage"
                            type="file"
                            style={{ display: "none" }}
                            accept="image/*"
                            onChange={(e) => {
                              onImageChange(e);
                              field.onChange(e);
                            }}
                          />
                        )}
                        rules={{ validate: validateImage }}
                      />
                      <div className={styles.cancelIcon}>
                        {vehiclePreview && (
                          <MdCancel
                            onClick={(e) => {
                              onImageRemove(e);
                            }}
                          />
                        )}
                      </div>
                      {vehiclePreview ? (
                        <div className={styles.uploadInputImg}>
                          <img src={vehiclePreview} />
                        </div>
                      ) : (
                        <div className={styles.uploadInput}>
                          <RiUploadCloud2Line size={45} />
                          <p>{t("UPLOAD_VEHICLE")}</p>
                        </div>
                      )}
                      <div className={styles.uploadIcon}>
                        <label
                          htmlFor="uploadImage"
                          className={styles.uploadbutton}
                        >
                          <CiCamera /> {t("UPLOAD")}
                        </label>
                      </div>
                    </div>
                    <div className={styles.centerError}>
                      {!vehiclePreview && errors.vehicleImage && (
                        <span className="validateError">
                          {errors.vehicleImage.message}
                        </span>
                      )}
                    </div>
                  </div>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t("DESCRIPTION")}</Form.Label>
                  <Form.Control
                    placeholder={`${t("ENTER_DISCRIPTION")}`}
                    as="textarea"
                    rows={3}
                    {...register("vehicleDescription", {
                      onChange: (e) => handleKeyPress(e),
                      required: {
                        value: true,
                        message: `${t("DESCIPTION_REQUIRED")}`,
                      },
                      minLength: {
                        value: 2,
                        message: `${t("DESCRIPTION_MINLENGTH")}`,
                      },
                      maxLength: {
                        value: 300,
                        message: `${t("DESCRIPTION_MAXLENGTH")}`,
                      },
                    })}
                  />
                  {errors.vehicleDescription && (
                    <span className="validateError">
                      {errors.vehicleDescription.message}
                    </span>
                  )}
                </Form.Group>
                <div className={styles.updateBtn}>
                  {vanList && vanList.vehicle_type_id ? (
                    <button type="submit">{t("UPDATE_VAN_TEXT")}</button>
                  ) : (
                    <button type="submit">{t("ADD_VAN")}</button>
                  )}
                </div>
              </Form>
            </>
          </Modal.Body>
        </Modal>

        {/* vehicle color modal */}
        <VehicletColorModal
          setVehicleColorModal={setVehicleColorModal}
          vehicleColorModal={vehicleColorModal}
          setValue={setValue}
          selectVehicleColor={selectVehicleColor}
          setSelectVehicleColor={setSelectVehicleColor}
          clearErrors={clearErrors}
        />

        {/* vehicle category modal */}
        <VehicleTypeModal
          setVehicleTypeModal={setVehicleTypeModal}
          vehicleTypeModal={vehicleTypeModal}
          selectVehicle={selectVehicle}
          setSelectVehicle={setSelectVehicle}
          setValue={setValue}
          clearErrors={clearErrors}
        />
      </div>
    </>
  );
}

export default AddVanPopup;
