import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Styles from "../Jobs/jobs.module.css";
import { Col, Row } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { FurnitureTable } from "../../mockData";
import userImage from "../../Assests/Images/UserTable3.png";
import VanSelect from "../../Assests/Images/userSelectvan.png";
// import ProgressBar from "react-bootstrap/ProgressBar";
import { ProgressBar } from "react-bootstrap";
import LocationCom from "./LocationCom";
import PickupOrderImg1 from "../../Assests/Images/progress_1Icon.png";
import PickupOrderImg2 from "../../Assests/Images/progress_2Icon.png";
import PickupOrderImg3 from "../../Assests/Images/progress_3Icon.png";
import PickupOrderImg4 from "../../Assests/Images/progress_4Icon.png";
import Footer from "../Footer/Footer";

const JobDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const now = 100;
  return (
    <div className="adminPageWrapper">
      <div className="adminPageInner">
        <div className="adminPageInner_sidebar">
          <Sidebar />
        </div>
        <div className="adminPageInner_rightside">
          <div className="headersection">
            <Header />
          </div>

          <div className="adminPageInner_heading hh">
            <div className="jobDetailsSection">
              {/* ---userDetail--BackBtn---- */}
              <div className="userDetailsBackBtn">
                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate("/jobs");
                  }}
                >
                  <svg
                    width="58"
                    height="58"
                    viewBox="0 0 58 58"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g filter="url(#filter0_d_1734_2262)">
                      <circle cx="29" cy="29" r="25" fill="#ECECEC" />
                    </g>
                    <path
                      d="M23.4114 29.958L31.578 38.1247L29.4999 40.1663L17.8333 28.4997L29.4999 16.833L31.578 18.8747L23.4114 27.0413H41.1666V29.958H23.4114Z"
                      fill="#202020"
                    />
                    <defs>
                      <filter
                        id="filter0_d_1734_2262"
                        x="0"
                        y="0"
                        width="58"
                        height="58"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood
                          floodOpacity="0"
                          result="BackgroundImageFix"
                        />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset />
                        <feGaussianBlur stdDeviation="2" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_1734_2262"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_1734_2262"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </span>
                <h1>{t("JOBS_DETAIL")}</h1>
              </div>

              <div className="jobDetailsInner">
                {/* --Status-- */}
                <div className={Styles.statusText}>
                  <span>
                    {t("STATUS")}&nbsp;:&nbsp;<p>On The Way</p>
                  </span>
                </div>

                {/* ---Pickup Order--- */}
                <div className={Styles.pickupOrderStatus}>
                  <div className={Styles.pickupOrderStatusInner}>
                    <div className={Styles.statusInnerPickup}>
                      <div className={Styles.statusPickupLeft}>
                        <span>
                          <img src={PickupOrderImg1} />
                        </span>
                        <div>
                          <h1>{t("PICKUP_ORDER")}</h1>
                          <p>Today’s 12:25 PM</p>
                        </div>
                      </div>
                    </div>

                    <div className={Styles.statusInnerPickup}>
                      <span>
                        <img src={PickupOrderImg2} />
                      </span>
                      <div>
                        <h1>{t("ON_THE_WAY")}</h1>
                        <p>Today’s 12:25 PM</p>
                      </div>
                    </div>

                    <div className={Styles.statusInnerPickup}>
                      <span>
                        <img src={PickupOrderImg3} />
                      </span>
                      <div>
                        <h1>{t("REACHED")}</h1>
                        <p>Today’s 12:25 PM</p>
                      </div>
                    </div>

                    <div className={Styles.statusInnerPickup}>
                      <span>
                        <img src={PickupOrderImg4} />
                      </span>
                      <div>
                        <h1>{t("DELIVERED")}</h1>
                        <p>Today’s 12:25 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ---Furniture & Other Items-- */}
                <Row>
                  <Col lg={8}>
                    <div className={Styles.furnitureMain}>
                      <div className={Styles.furnitureinnerTopText}>
                        <h1>{t("FURNITURE_OTHER_ITEMS")}</h1>
                      </div>

                      <div>
                        <div className="tableMainSection">
                          <div className="tableMainInnerNew">
                            <div className="jobdetailsTableInner">
                              <Table className="mb-0" striped responsive="xl">
                                <thead>
                                  <tr className="align-middle">
                                    <th className="jobDettable subCategoryPadding">
                                      {t("SUB_CATEGORY")}
                                    </th>
                                    <th className="jobDettable">
                                      {t("ITEM_NAME")}
                                    </th>
                                    <th className="jobDettable">
                                      {t("WIDTH")}
                                    </th>
                                    <th className="jobDettable">
                                      {t("HEIGHT")}
                                    </th>
                                    <th className="jobDettable">
                                      {t("DEPTH")}
                                    </th>
                                    <th className="jobDettable">
                                      {t("WEIGHT")}
                                    </th>
                                    <th className="jobDettable tablethRight ">
                                      {t("QUANTITY")}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {FurnitureTable.map((item, index) => {
                                    return (
                                      <tr key={index} className="align-middle">
                                        <td
                                          className="jobDettabletableTdText  subCategoryPadding"
                                          style={{ minWidth: "150px" }}
                                        >
                                          {item.Sub_Category}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText"
                                          style={{ minWidth: "150px" }}
                                        >
                                          {item.Item_Name}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText"
                                          style={{ minWidth: "60px" }}
                                        >
                                          {item.Width}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText"
                                          style={{ minWidth: "60px" }}
                                        >
                                          {item.Height}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText"
                                          style={{ minWidth: "60px" }}
                                        >
                                          {item.Depth}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText"
                                          style={{ minWidth: "60px" }}
                                        >
                                          {item.Weighte}
                                        </td>
                                        <td
                                          className="jobDettabletableTdText text-center"
                                          style={{ minWidth: "50px" }}
                                        >
                                          {item.Quantity}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </Table>
                            </div>
                          </div>
                        </div>
                      </div>
                      <hr className={Styles.jobDetailsline} />
                      <div className={Styles.paymentStatus}>
                        <Row>
                          <Col lg={6}>
                            <div className={Styles.helpertabs}>
                              <h1>Helper</h1>
                              <p>Driver + 1</p>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <div className={Styles.helperRight}>
                              <h1>Availability</h1>
                              <span>
                                25 Dec 2023
                                <p>12:10PM - 02:25PM</p>
                              </span>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <div className={Styles.customerInfo}>
                              <h1>{t("CUSTOMER_INFO")}</h1>
                              <div className={Styles.customerInfoInner}>
                                <span>
                                  <img src={userImage} />
                                </span>
                                <div className={Styles.customerText}>
                                  <h1>Naitali Portman </h1>
                                  <p>naitali.poetman@gmail.com</p>
                                </div>
                              </div>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <div className={Styles.customerInfo}>
                              <h1>{t("DRIVER_INFO")}</h1>
                              <div className={Styles.customerInfoInner}>
                                <span>
                                  <img src={userImage} />
                                </span>
                                <div className={Styles.customerText}>
                                  <h1>Jonathan Major </h1>
                                  <p>naitali.poetman@gmail.com</p>
                                </div>
                              </div>
                            </div>
                          </Col>

                          <Col lg={12}>
                            <div className={Styles.paymentAmount}>
                              <div className={Styles.helpertabs}>
                                <h1>{t("AMOUNT")}</h1>
                                <p>£238.00</p>
                              </div>
                            </div>
                          </Col>
                          <Col lg={12}>
                            <div className={Styles.paymentAmount}>
                              <div className={Styles.helpertabs}>
                                <h1>{t("TOTAL_AMOUNT")}</h1>
                                <p>£238.00</p>
                              </div>
                            </div>
                          </Col>
                        </Row>

                        <div className={Styles.statusTextMain}>
                          <div className={Styles.statusText}>
                            <span>
                              {t("PAYMENT_STATUS")}&nbsp;:&nbsp;
                              <p>On The Way</p>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={Styles.releasePaymentBtn}>
                      <button>{t("RELEASE_PAYMENT")}</button>
                    </div>
                  </Col>

                  {/* ----right---- */}
                  <Col lg={4}>
                    <div className={Styles.MapMainSection}>
                      <div className={Styles.MapMainSectionInner}>
                        <Row>
                          <Col className="mb-3">
                            <div className={Styles.MapImg}>
                              {/* <img src={MapImg} /> */}
                              <LocationCom />
                            </div>
                          </Col>
                        </Row>

                        <div className={Styles.locationMainDiv}>
                          <div className={Styles.locationProgressBar}>
                            <ProgressBar
                              now={now}
                              label={`${now}%`}
                              visuallyHidden
                            />
                          </div>
                          <div className={Styles.allLocationMainDiv}>
                            <div className={Styles.sourseLocation}>
                              <p>{t("SOURCE_LOCATION")}</p>
                              <h1>
                                2885 Coburn Hollow Road North Pekin 61554
                                Illinois, south Avenue USA
                              </h1>
                              <div className={Styles.floorDetails}>
                                <span>
                                  {t("PROPERTY")}&nbsp;:&nbsp;<p>Flat</p>
                                  {t("FLOOR")}&nbsp;:&nbsp;<p>2nd floor</p>Lift
                                  {t("AVAILABLE")}&nbsp;:&nbsp;
                                  <p className={Styles.liftAvailableLine}>No</p>
                                </span>
                              </div>
                            </div>
                            <div className={Styles.sourseLocation}>
                              <p>{t("DESTINATION_LOCATION")}</p>
                              <h1>
                                2885 Coburn Hollow Road North Pekin 61554
                                Illinois, south Avenue USA
                              </h1>
                              <div className={Styles.floorDetails}>
                                <span>
                                  {t("PROPERTY")}&nbsp;:&nbsp;<p>Flat</p>
                                  {t("FLOOR")}&nbsp;:&nbsp;<p>2nd floor</p>Lift
                                  {t("AVAILABLE")}&nbsp;:&nbsp;
                                  <p className={Styles.liftAvailableLine}>No</p>
                                </span>
                              </div>
                            </div>
                            <div className={Styles.destinationlocation}></div>
                          </div>
                        </div>
                      </div>

                      <div className={Styles.stopsBootom}>
                        <div className={Styles.stopsBootomInner}>
                          <h1>{t("STOPS")}</h1>

                          <p>
                            2885 Coburn Hollow Road North Pekin 61554 Illinois,
                            south Avenue USA
                          </p>
                        </div>
                        <span className={Styles.stopsBootomLine} />
                        <div className={Styles.stopsBootomInner}>
                          <p>
                            2885 Coburn Hollow Road North Pekin 61554 Illinois,
                            south Avenue USA
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className={Styles.SelectVan}>
                      <div className={Styles.SelectVanInner}>
                        <h1>LUTON VAN</h1>
                        <p>TF U 157</p>
                      </div>
                      <span>
                        <img src={VanSelect} />
                      </span>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default JobDetails;
