import { Button, Col, Row } from "react-bootstrap";
import { FiArrowLeft } from "react-icons/fi";
import styles from "../CreateJob.module.css";
import tabStyles from "./Tabs.module.css";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab, updateJobData } from "../../../Redux/Slices/createJob";
import { getActiveTab } from "../helper";
import { useEffect, useState } from "react";
import { vehicleOptions } from "../../../../src/mockData";
import Confirm from "../Modals/confirm";
import Toster from "../../../Utils/Toster";

function Fourth() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const jobData = useSelector((state) => state.createJob);

  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [openViewGuide, setOpenViewGuide] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  // const vehicleOptions = [];

  useEffect(() => {
    if (
      jobData.createJobData &&
      jobData.createJobData.fourth &&
      jobData.createJobData.fourth.isSubmit
    ) {
      setSelectedVehicle(jobData.createJobData.fourth.selectedVehicle);
    }
  }, []);

  const onBack = () => {
    if (openViewGuide) {
      setOpenViewGuide(false);
      return;
    }
    if (jobData.createJobData.second.isCustomItems) {
      dispatch(setActiveTab("third"));
    } else {
      dispatch(setActiveTab("second"));
    }
  };

  const goToNext = () => {
    if (selectedVehicle) {
      setShowConfirm(true);
    } else {
      Toster(t("SELECT_VEHICLE_TYPE"), "error");
    }
  };

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const viewVanSizeGuide = () => {
    setOpenViewGuide(true);
  };

  const handleConfirm = () => {
    dispatch(
      updateJobData({
        step: "fourth",
        data: { selectedVehicle, isSubmit: true },
      })
    );
    dispatch(setActiveTab("fifth"));
    setShowConfirm(false);
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <div className="main">
        <div className="spaceTopManage">
          <div className={styles.topHead}>
            <div className="backarrow">
              <FiArrowLeft onClick={() => onBack()} />
            </div>
            {openViewGuide && (
              <div className="backarrow">
                <span className={tabStyles.viewGuideHead}>
                  {t("VAN_GUIDE")}
                </span>
              </div>
            )}
            <div className="backarrow">
              <span className={styles.tabCount}>
                <strong>{getActiveTab(jobData.activeTab)}</strong>
                <span>/5</span>
              </span>
            </div>
          </div>
          {!openViewGuide && (
            <div className={styles.topSubContainer}>
              <div className={styles.topSubHead}>
                {/* <div
                  className={styles.topSubHeadTitle}
                  style={{ textTransform: "uppercase" }}
                >
                  {t("SELECT_VEHICLE_TYPE")}
                </div> */}
                <div className={styles.topHeading}>
                  <div className={styles.backarrow}>
                    <FiArrowLeft onClick={() => onBack()} />
                  </div>
                  <div
                    className={styles.topSubHeadTitle}
                    style={{ textTransform: "uppercase" }}
                  >
                    {t("SELECT_VEHICLE_TYPE")}
                  </div>
                  <div className={styles.tabCounting}>
                    <strong>{getActiveTab(jobData.activeTab)}</strong>
                    <span>/5</span>
                  </div>
                </div>
                <div className={styles.topSubHeadDesc}>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type.
                </div>
                <div>
                  <div className={tabStyles.vehicleSectionWrapper}>
                    <div className={tabStyles.vanSizeGuide}>
                      <span onClick={() => viewVanSizeGuide()}>
                        {t("VIEW_VAN_GUIDE")}
                      </span>
                    </div>
                    <Row style={{ justifyContent: "left" }}>
                      {jobData.vehicleInfoList.map((vehicle) => {
                        return (
                          <Col lg={3} md={4} sm={6} className="mb-3">
                            <div
                              onClick={() => handleSelectVehicle(vehicle)}
                              style={{
                                backgroundColor:
                                  selectedVehicle?.id === vehicle.id
                                    ? "#0A3CD1"
                                    : "white",
                                color:
                                  selectedVehicle?.id === vehicle.id
                                    ? "white"
                                    : "",
                              }}
                              className={tabStyles.vehicleSection}
                            >
                              <div>
                                <img
                                  src={vehicle.vehicle_image}
                                  alt="lutonVan"
                                  className={tabStyles.vehicleImage}
                                />
                              </div>
                              <div className={tabStyles.vehicleName}>
                                {vehicle.vehicle_name}
                              </div>
                              <div
                                className={tabStyles.vehicleTitle}
                                title={
                                  vehicle.vehicle_description.length > 40
                                    ? vehicle.vehicle_description
                                    : null
                                }
                              >
                                {vehicle.vehicle_description}
                              </div>
                            </div>
                          </Col>
                        );
                      })}
                    </Row>
                  </div>
                </div>
              </div>
            </div>
          )}
          {openViewGuide && (
            <div className={styles.topSubContainer}>
              <div className={styles.topSubHead}>
                <div className={tabStyles.topHeadingVan}>
                  <div className={styles.backarrow}>
                    <FiArrowLeft onClick={() => onBack()} />
                  </div>
                  <div
                    className={styles.topSubHeadTitle}
                    style={{ textTransform: "uppercase" }}
                  >
                    {t("VAN_GUIDE")}
                  </div>
                  <div className={styles.tabCounting}>
                    <strong>{getActiveTab(jobData.activeTab)}</strong>
                    <span>/5</span>
                  </div>
                </div>
                <div className={styles.topSubHeadDesc}>
                  Struggling to decide what size of moving van you need? Our
                  support team are happy to advise you on the best size vehicle
                  for your move but the following will give you an idea of the
                  typical vehicle size requirements and uses. Or why not try
                  our.
                </div>
                <div>
                  <div className={tabStyles.vehicleSectionWrapper}>
                    <Row
                      style={{
                        justifyContent: "left",
                      }}
                    >
                      {vehicleOptions.map((vehicle, ind) => {
                        return (
                          <>
                            {ind % 2 == 0 ? (
                              <Row
                                // style={{
                                //   justifyContent: "space-between",
                                //   alignItems: "center",
                                // }}
                                className={tabStyles.oddVehicleRow}
                              >
                                <Col className="mb-3">
                                  {/* <Col className={tabStyles.oddFirst}> */}
                                  <div className={tabStyles.vehicleTextView}>
                                    <div className={tabStyles.vehicleViewTitle}>
                                      Typical Giant (Luton) Van Load Space
                                      Specifications
                                    </div>
                                    <div className={tabStyles.vehicleViewDesc}>
                                      The Luton Van is the champion of 3 bedroom
                                      flat/house removals, office relocations
                                      and heavy item moves. The Luton Van
                                      provides superb flexibility for bulky
                                      items such as furniture and crates.Unlike
                                      panel vans, the entire load space is above
                                      the rear wheels, so the internal wheel
                                      arches don't interfere with your loading
                                      space. There is no better van for fitting
                                      everything in on your moving day.
                                    </div>
                                    <div className={tabStyles.vehicleViewInfo}>
                                      <div> Length: 4.0 m / 13.1 ft </div>
                                      <div> Width: 2.0 m / 6.5 ft</div>
                                      <div> Height: 2.2 m / 7.2 ft</div>
                                      <div> Payload: 1200-1600 kg</div>
                                      <div> Seats (inc driver): 3</div>
                                    </div>
                                  </div>
                                </Col>
                                <Col lg={3} md={4} sm={6} className="mb-3">
                                  <div>
                                    <img
                                      src={vehicle.image}
                                      alt="lutonVan"
                                      className={tabStyles.vehicleImage}
                                    />
                                  </div>
                                </Col>
                              </Row>
                            ) : (
                              //  { ind + 1 < vehicleOptions.length && <hr />}
                              <Row
                                // style={{
                                //   justifyContent: "space-between",
                                //   alignItems: "center",
                                // }}
                                className={tabStyles.evenVehicleRow}
                              >
                                <Col lg={3} md={4} sm={6} className="mb-3">
                                  <div>
                                    <img
                                      src={vehicle.image}
                                      alt="lutonVan"
                                      className={tabStyles.vehicleImage}
                                    />
                                  </div>
                                </Col>
                                <Col className="mb-3">
                                  <div
                                    className={tabStyles.vehicleTextView}
                                    style={{ textAlign: "right" }}
                                  >
                                    <div className={tabStyles.vehicleViewTitle}>
                                      Typical Giant (Luton) Van Load Space
                                      Specifications
                                    </div>
                                    <div className={tabStyles.vehicleViewDesc}>
                                      The Luton Van is the champion of 3 bedroom
                                      flat/house removals, office relocations
                                      and heavy item moves. The Luton Van
                                      provides superb flexibility for bulky
                                      items such as furniture and crates.Unlike
                                      panel vans, the entire load space is above
                                      the rear wheels, so the internal wheel
                                      arches don't interfere with your loading
                                      space. There is no better van for fitting
                                      everything in on your moving day.
                                    </div>
                                    <div
                                      className={tabStyles.vehicleViewInfo}
                                      style={{ justifyContent: "flex-end" }}
                                    >
                                      <div> Length: 4.0 m / 13.1 ft </div>
                                      <div> Width: 2.0 m / 6.5 ft</div>
                                      <div> Height: 2.2 m / 7.2 ft</div>
                                      <div> Payload: 1200-1600 kg</div>
                                      <div> Seats (inc driver): 3</div>
                                    </div>
                                  </div>
                                </Col>
                              </Row>
                            )}

                            {ind + 1 < vehicleOptions.length && <hr />}
                          </>
                        );
                      })}
                    </Row>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className={tabStyles.furnitureSection}>
            <div className={styles.nextBtnFooter}>
              {!openViewGuide && (
                <button className={styles.nextBtn} onClick={() => goToNext()}>
                  <span>{t("NEXT")}</span>
                </button>
              )}
              <div className={styles.chatFeature}>
                {/* <img src={chatIcon} alt="chat-image" /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Confirm
        show={showConfirm}
        subTitle={
          "Make sure you have selected right vehicle and checked van size guide."
        }
        handleConfirm={handleConfirm}
        handleCancel={handleCancel}
      />
    </>
  );
}
export default Fourth;
