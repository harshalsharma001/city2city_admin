import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import Styles from "../Jobs/jobs.module.css";
import { Col, Row } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import PickupOrderImg1 from "../../Assests/Images/progress_1Icon.png";
import PickupOrderImg2 from "../../Assests/Images/progress_2Icon.png";
import PickupOrderImg3 from "../../Assests/Images/progress_3Icon.png";
import PickupOrderImg4 from "../../Assests/Images/progress_4Icon.png";
import Footer from "../Footer/Footer";
import SwiftVanApi from "../../helpers/Api";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { PiCurrencyGbpBold } from "react-icons/pi";
import { Rating } from "@mui/material";
import moment from "moment";
import { capitalizeFirstLetter } from "../../Utils/CapitalFirstLetter";
import Loader from "../../Validation/LoadingSpinner";
import MapView from "./MapView";
import { GrFormSubtract } from "react-icons/gr";
import AssignDriverPopup from "./AssignDriverPopup";
import { Form } from "react-bootstrap";
import { calculateTotalAmountWithDiscount } from "../../Utils/CalculateAmountJob";
import { HorizontalNonLinearStepper } from "../../Utils/ProgressBar";

//----function for job details page-----------
const JobDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const { userToken } = useSelector((state) => state.user);
  const [jobData, setJobData] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // --coupon show popoup
  const [assignDriverShow, SetAssignDriverShow] = useState(false);
  const AssignDriverHandleClose = () => SetAssignDriverShow(false);
  const AssignDriverHandleShow = () => SetAssignDriverShow(true);

  // function for get job details api calling
  async function jobDetails() {
    let requestData = new FormData();
    requestData.append("job_id", id);
    setIsLoading(true);
    const details = await SwiftVanApi.jobDetails(requestData, userToken);
    const msg = details && details.data && details.data.message;
    const ResponseCode =
      STATUS_MSG[details && details.data && details.data.code];
    if (details && details.code === STATUS_CODES.SUCCESS) {
      setJobData(details && details.data);
      setIsLoading(false);
    } else if (
      details &&
      details.data &&
      details.data.code === STATUS_CODES.INVALID_TOKEN
    ) {
      dispatch(userLogoutClear());
      Toster(t("SESSION_EXPIRED"), "error");
      navigate("/");
      setIsLoading(false);
    } else {
      setIsLoading(false);
      if (
        details &&
        details.data &&
        details.data.code === STATUS_CODES.SERVER_VALIDATION
      ) {
        Toster(msg, "error");
      } else {
        Toster(t(ResponseCode), "error");
      }
    }
  }

  useEffect(() => {
    jobDetails();
  }, []);

  const updatedTableList = jobData?.items?.filter((job) => {
    return job.is_custom_item === 0;
  });

  const updatedOwnItemTableList = jobData?.items?.filter((job) => {
    return job.is_custom_item === 1;
  });

  console.log("updatedOwnItemTableList", updatedOwnItemTableList);
  console.log("updatedTableList1", updatedTableList);

  return (
    <>
      {isLoading ? <Loader /> : ""}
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
                      navigate(-1);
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
                      {t("STATUS")}&nbsp;:&nbsp;
                      {jobData && jobData.job_status == "pending" && (
                        <p className="PendingClass">{t("PENDING")}</p>
                      )}
                      {jobData && jobData.job_status == "inprogress" && (
                        <p>{t("INPROGRESS")}</p>
                      )}
                      {jobData && jobData.job_status == "complete" && (
                        <p className="activeClass">{t("COMPLETE")}</p>
                      )}
                      {jobData && jobData.job_status == "cancel_by_admin" && (
                        <p className="InactiveClass">{t("CANCEL_ADMIN")}</p>
                      )}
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
                          <img src={PickupOrderImg4} />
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
                          <img src={PickupOrderImg2} />
                        </span>
                        <div>
                          <h1>{t("DELIVERED")}</h1>
                          <p>Today’s 12:25 PM</p>
                        </div>
                      </div>

                      <HorizontalNonLinearStepper />
                    </div>
                  </div>

                  <Row>
                    <Col lg={8}>
                      <div className={Styles.furnitureMain}>
                        {/* ---Furniture & Other Items-- */}
                        {updatedTableList && updatedTableList.length > 0 ? (
                          <>
                            <div>
                              <div className={Styles.furnitureinnerTopText}>
                                <h1>{jobData && jobData.name}</h1>
                              </div>

                              <div className="tableMainSection">
                                <div className="tableMainInnerNew">
                                  <div className="jobdetailsTableInner">
                                    <Table
                                      className="mb-0"
                                      striped
                                      responsive="lg"
                                    >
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
                                        {updatedTableList &&
                                        updatedTableList.length > 0 ? (
                                          updatedTableList.map(
                                            (item, index) => {
                                              return (
                                                <tr
                                                  key={index}
                                                  className="align-middle"
                                                >
                                                  <td
                                                    className="jobDettabletableTdText  subCategoryPadding"
                                                    style={{
                                                      minWidth: "150px",
                                                    }}
                                                  >
                                                    {item &&
                                                    item.category_name ? (
                                                      <>
                                                        {capitalizeFirstLetter(
                                                          item &&
                                                            item.category_name
                                                        )}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{
                                                      minWidth: "150px",
                                                    }}
                                                  >
                                                    {item && item.item ? (
                                                      <>
                                                        {capitalizeFirstLetter(
                                                          item && item.item
                                                        )}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.width ? (
                                                      <>
                                                        {item && item.width}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.height ? (
                                                      <>
                                                        {item && item.height}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.depth ? (
                                                      <>
                                                        {item && item.depth}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item &&
                                                    item.estimated_weight ? (
                                                      <>
                                                        {item &&
                                                          item.estimated_weight}
                                                        {item &&
                                                          item.weight_unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText text-center"
                                                    style={{ minWidth: "50px" }}
                                                  >
                                                    {item && item.quantity ? (
                                                      <>
                                                        {item && item.quantity}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                </tr>
                                              );
                                            }
                                          )
                                        ) : (
                                          <tr>
                                            <td
                                              colSpan="7"
                                              className="centeredCell"
                                            >
                                              <div className="dataRecord">
                                                {t("NO_REC_FOUND")}
                                              </div>
                                            </td>
                                          </tr>
                                        )}
                                      </tbody>
                                    </Table>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <hr className={Styles.jobDetailsline} />
                          </>
                        ) : (
                          ""
                        )}

                        {/* --Own Item-- */}
                        <div className={Styles.ownItemTable}>
                          {updatedOwnItemTableList &&
                          updatedOwnItemTableList.length > 0 ? (
                            <>
                              <div className={Styles.furnitureinnerTopText}>
                                <h1>{t("OWN_ITEM")}</h1>
                              </div>

                              <div className="tableMainSection">
                                <div className="tableMainInnerNew">
                                  <div className="jobdetailsTableInner">
                                    <Table
                                      className="mb-0"
                                      striped
                                      responsive="lg"
                                    >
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
                                        {updatedOwnItemTableList &&
                                        updatedOwnItemTableList.length > 0 ? (
                                          updatedOwnItemTableList.map(
                                            (item, index) => {
                                              return (
                                                <tr
                                                  key={index}
                                                  className="align-middle"
                                                >
                                                  <td
                                                    className="jobDettabletableTdText  subCategoryPadding"
                                                    style={{
                                                      minWidth: "150px",
                                                    }}
                                                  >
                                                    {item &&
                                                    item.category_name ? (
                                                      <>
                                                        {capitalizeFirstLetter(
                                                          item &&
                                                            item.category_name
                                                        )}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{
                                                      minWidth: "150px",
                                                    }}
                                                  >
                                                    {item && item.item ? (
                                                      <>
                                                        {capitalizeFirstLetter(
                                                          item && item.item
                                                        )}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.width ? (
                                                      <>
                                                        {item && item.width}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.height ? (
                                                      <>
                                                        {item && item.height}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item && item.depth ? (
                                                      <>
                                                        {item && item.depth}
                                                        {item && item.unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText"
                                                    style={{ minWidth: "60px" }}
                                                  >
                                                    {item &&
                                                    item.estimated_weight ? (
                                                      <>
                                                        {item &&
                                                          item.estimated_weight}
                                                        {item &&
                                                          item.weight_unit}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                  <td
                                                    className="jobDettabletableTdText text-center"
                                                    style={{ minWidth: "50px" }}
                                                  >
                                                    {item && item.quantity ? (
                                                      <>
                                                        {item && item.quantity}
                                                      </>
                                                    ) : (
                                                      "NA"
                                                    )}
                                                  </td>
                                                </tr>
                                              );
                                            }
                                          )
                                        ) : (
                                          <tr>
                                            <td
                                              colSpan="7"
                                              className="centeredCellJobDetails"
                                            >
                                              <div className="jobDetailsTableRecode">
                                                {t("NO_REC_FOUND")}
                                              </div>
                                            </td>
                                          </tr>
                                        )}
                                      </tbody>
                                    </Table>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            ""
                          )}
                        </div>

                        <div className={Styles.paymentStatus}>
                          <Row>
                            <Col lg={6}>
                              <div className={Styles.helpertabs}>
                                <h1>{t("HELPER")}</h1>
                                <p>
                                  {jobData && jobData.helper_type
                                    ? jobData.helper_type
                                    : "NA"}
                                </p>
                              </div>
                            </Col>
                            <Col lg={6}>
                              <div className={Styles.helperRight}>
                                <h1>{t("TIME_OF_JOB")}</h1>
                                <span>
                                  {moment(jobData && jobData.availability_date)
                                    .subtract(1, "year")
                                    .format("DD MMM YYYY")}
                                  ,&nbsp;
                                  {moment(
                                    jobData && jobData.availability_time,
                                    "HH:mm:ss "
                                  ).format("hh:mm A")}
                                  {/* <p>
                                    {moment(
                                      jobData && jobData.availability_time,
                                      "HH:mm:ss"
                                    ).format("hh:mmA")}
                                  </p> */}
                                </span>
                              </div>
                            </Col>
                            <Col lg={12}>
                              <div className={Styles.customerInfo}>
                                <h1>{t("CUSTOMER_INFO")}</h1>
                                <div className={Styles.customerInfoInner}>
                                  <span>
                                    <img
                                      src={
                                        jobData &&
                                        jobData.customer_profile_image
                                      }
                                    />
                                  </span>
                                  <div className={Styles.customerText}>
                                    <h1>
                                      {jobData && jobData.customer_first_name}{" "}
                                      {jobData && jobData.customer_last_name}
                                    </h1>
                                    <p>{jobData && jobData.customer_email}</p>
                                  </div>
                                </div>
                              </div>
                            </Col>
                            {/* <Col lg={6}>
                              <div className={Styles.customerInfo}>
                                <h1>{t("DRIVER_INFO")}</h1>
                                <div className={Styles.customerInfoInner}>
                                  <span>
                                    <img
                                      src={
                                        jobData && jobData.driver_profile_image
                                      }
                                    />
                                  </span>
                                  <div className={Styles.customerText}>
                                    <h1>
                                      {jobData && jobData.driver_first_name}{" "}
                                      {jobData && jobData.driver_last_name}
                                    </h1>
                                    <p>{jobData && jobData.driver_email}</p>
                                  </div>
                                </div>
                              </div>
                            </Col> */}
                          </Row>
                        </div>

                        <div className={Styles.driverInfoMain}>
                          <div className={Styles.driverInfoInner}>
                            <div className={Styles.driverInfoMainInnerTop}>
                              <p>{t("DRIVER_INFO")}</p>{" "}
                              <span>{t("REJECTED_BTN")}</span>
                            </div>

                            <div className={Styles.driverInfoBootomMian}>
                              <span>
                                <img
                                  src={
                                    jobData && jobData.customer_profile_image
                                  }
                                />
                                <button
                                  onClick={() => {
                                    AssignDriverHandleShow();
                                  }}
                                >
                                  {t("ASSIGN_DRIVER")}
                                </button>
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className={Styles.paymentAmountSummary}>
                          <Row>
                            <Col lg={12}>
                              <div
                                className={Styles.paymentAmount}
                                style={{ borderTopRightRadius: "4px" }}
                              >
                                <div className={Styles.helpertabs}>
                                  <h1>{t("AMOUNT")}</h1>
                                  {jobData && jobData.payment_summary ? (
                                    <p>
                                      <span className={Styles.currancySymbol}>
                                        {jobData &&
                                          jobData.payment_summary[0]
                                            .currency_symbol}
                                      </span>
                                      {parseFloat(
                                        jobData &&
                                          jobData.payment_summary[0].amount
                                      ).toFixed(2)}
                                    </p>
                                  ) : (
                                    "0.00"
                                  )}
                                </div>
                              </div>
                            </Col>
                            <Col lg={12}>
                              <div className={Styles.paymentAmount}>
                                <div className={Styles.helpertabs}>
                                  <h1>{t("APPLIED_COUPON")}</h1>
                                  {jobData &&
                                  jobData.payment_summary[0]
                                    .coupon_code_value ? (
                                    <p className={Styles.currancyRed}>
                                      <GrFormSubtract />
                                      <span className={Styles.currancySymbol}>
                                        {jobData &&
                                          jobData.payment_summary[0]
                                            .currency_symbol}
                                      </span>
                                      {parseFloat(
                                        jobData &&
                                          jobData.payment_summary[0]
                                            .coupon_code_value
                                      ).toFixed(2)}
                                    </p>
                                  ) : (
                                    <span className={Styles.naClass}>
                                      £0.00
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Col>
                            <Col lg={12}>
                              <div className={Styles.paymentAmount}>
                                <div className={Styles.helpertabs}>
                                  <h1>{t("DRIVER_EARNING")}</h1>
                                  {jobData &&
                                  jobData.payment_summary[0].DiverEarning ? (
                                    <p>
                                      <span className={Styles.currancySymbol}>
                                        {jobData &&
                                          jobData.payment_summary[0]
                                            .currency_symbol}
                                      </span>
                                      {parseFloat(
                                        jobData && jobData.payment_summary[0]
                                      ).toFixed(2)}
                                    </p>
                                  ) : (
                                    <span className={Styles.naClass}>
                                      £0.00
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Col>
                            <Col lg={12}>
                              <div className={Styles.paymentAmount}>
                                <div className={Styles.helpertabs}>
                                  <h1>{t("ADMIN_COMMISSION")}</h1>
                                  {jobData &&
                                  jobData.payment_summary[0]
                                    .admin_commission ? (
                                    <p>
                                      <span className={Styles.currancySymbol}>
                                        {jobData &&
                                          jobData.payment_summary[0]
                                            .currency_symbol}
                                      </span>

                                      {parseFloat(
                                        calculateTotalAmountWithDiscount(
                                          jobData,
                                          "commission"
                                        )
                                      ).toFixed(2)}
                                    </p>
                                  ) : (
                                    "£0.00"
                                  )}
                                </div>
                              </div>
                            </Col>
                            {/* <Col lg={12}>
                              <div className={Styles.paymentAmount}>
                                <div className={Styles.helpertabs}>
                                  <h1>{t("TOTAL_AMOUNT")}</h1>
                                  {jobData && jobData.payment_summary ? (
                                    <p>
                                      <span className={Styles.currancySymbol} >{jobData &&
                                        jobData.payment_summary[0]
                                          .currency_symbol}</span>
                                      {parseFloat(
                                        jobData &&
                                          jobData.payment_summary[0]
                                            .total_amount
                                      ).toFixed(2)}
                                    </p>
                                  ) : (
                                    "NA"
                                  )}
                                </div>
                              </div>
                            </Col> */}

                            <Col lg={12}>
                              <div className={Styles.paymentAmount}>
                                <div className={Styles.helpertabs}>
                                  <h1>{t("TOTAL_AMOUNT")}</h1>
                                  <div className={Styles.totalAmoutRight}>
                                    <Form.Control
                                      type="text"
                                      className={Styles.formControlInput}
                                      placeholder={t("Enter Amount")}
                                    />
                                    <p>Update</p>
                                  </div>
                                </div>
                              </div>
                            </Col>
                          </Row>
                          <div className={Styles.statusTextMain}>
                            <div className={Styles.statusText}>
                              <span>
                                {t("PAYMENT")}&nbsp;:&nbsp;
                                {jobData && jobData.payment_status ? (
                                  <>
                                    {jobData &&
                                      jobData.payment_status == "complete" && (
                                        <p className="activeClass">
                                          {t("COMPLETE")}
                                        </p>
                                      )}
                                    {jobData &&
                                      jobData.payment_status == "refunded" && (
                                        <p className="PendingClass">
                                          {t("REFUND")}
                                        </p>
                                      )}
                                    {jobData &&
                                      jobData.payment_status == "pending" && (
                                        <p>
                                          {jobData && jobData.payment_status}
                                        </p>
                                      )}
                                  </>
                                ) : (
                                  "NA"
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={Styles.releasePaymentBtn}>
                        {jobData &&
                        jobData.payment_release === "release_payment" ? (
                          <button>{t("RELEASE_PAYMENT")}</button>
                        ) : (
                          " "
                        )}
                      </div>
                    </Col>

                    {/* ----right---- */}
                    <Col lg={4}>
                      <div className={Styles.MapMainSection}>
                        <div className={Styles.MapMainSectionInner}>
                          <Row>
                            <Col className="mb-3">
                              <div className={Styles.MapImg}>
                                <MapView jobData={jobData} />
                              </div>
                            </Col>
                          </Row>

                          <div className={Styles.allLocationMainDiv}>
                            <div className={Styles.sourseLocation}>
                              <p>{t("SOURCE_LOCATION")}</p>
                              <h1>
                                {jobData && jobData.source_location && (
                                  <>
                                    {capitalizeFirstLetter(
                                      jobData && jobData.source_location
                                    )}
                                  </>
                                )}
                              </h1>
                              <div className={Styles.floorDetails}>
                                <span>
                                  {jobData && jobData.source_property && (
                                    <>
                                      {t("PROPERTY")}&nbsp;:&nbsp;
                                      <p>
                                        {jobData && jobData.source_property}
                                      </p>
                                    </>
                                  )}
                                  {jobData && jobData.source_floor_name && (
                                    <>
                                      {t("FLOOR")}&nbsp;:&nbsp;
                                      <p>
                                        {jobData && jobData.source_floor_name}
                                      </p>
                                    </>
                                  )}
                                  {t("LIFT")}
                                  {t("AVAILABLE")}&nbsp;:&nbsp;
                                  <p className={Styles.liftAvailableLine}>
                                    {jobData &&
                                    jobData.is_source_lift &&
                                    jobData.is_source_lift == 0 ? (
                                      <span className="InactiveClass">
                                        {t("NO")}
                                      </span>
                                    ) : (
                                      <span className="activeClass">
                                        {t("YES")}
                                      </span>
                                    )}
                                  </p>
                                </span>
                              </div>
                            </div>
                            <div className={Styles.sourseLocation}>
                              <p>{t("DESTINATION_LOCATION")}</p>
                              <h1>
                                {jobData && jobData.destination_location && (
                                  <>
                                    {" "}
                                    {capitalizeFirstLetter(
                                      jobData && jobData.destination_location
                                    )}
                                  </>
                                )}
                              </h1>
                              <div className={Styles.floorDetails}>
                                <span>
                                  {jobData && jobData.destination_property && (
                                    <>
                                      {t("PROPERTY")}&nbsp;:&nbsp;
                                      <p>
                                        {jobData &&
                                          jobData.destination_property}
                                      </p>
                                    </>
                                  )}
                                  {jobData &&
                                    jobData.destination_floor_name && (
                                      <>
                                        {t("FLOOR")}&nbsp;:&nbsp;
                                        <p>
                                          {jobData &&
                                            jobData.destination_floor_name}
                                        </p>
                                      </>
                                    )}
                                  {t("LIFT")}
                                  {t("AVAILABLE")}&nbsp;:&nbsp;
                                  <p className={Styles.liftAvailableLine}>
                                    {" "}
                                    {jobData &&
                                    jobData.is_destination_lift &&
                                    jobData.is_destination_lift == 0 ? (
                                      <span className="InactiveClass">
                                        {t("NO")}
                                      </span>
                                    ) : (
                                      <span className="activeClass">
                                        {t("YES")}
                                      </span>
                                    )}
                                  </p>
                                </span>
                              </div>
                            </div>
                            <div className={Styles.destinationlocation}></div>
                          </div>
                        </div>
                        {jobData &&
                          jobData.stops &&
                          jobData.stops.length > 0 && (
                            <div className={Styles.stopsBootom}>
                              <h1>{t("STOPS")}</h1>
                              {jobData &&
                                jobData.stops &&
                                jobData.stops.length > 0 &&
                                jobData.stops.map((item, index) => {
                                  return (
                                    <div key={index}>
                                      {index !== 0 && (
                                        <span
                                          className={Styles.stopsBootomLine}
                                        />
                                      )}
                                      <div className={Styles.stopsBootomInner}>
                                        <p>
                                          {capitalizeFirstLetter(
                                            item && item.location
                                          )}
                                        </p>
                                      </div>
                                    </div>
                                  );
                                })}
                            </div>
                          )}
                      </div>

                      <div className={Styles.SelectVan}>
                        <div className={Styles.SelectVanInner}>
                          <h1>{jobData && jobData.vehicle_name}</h1>
                          <p>TF U 157</p>
                        </div>
                        <span>
                          <img src={jobData && jobData.vehicle_image} />
                        </span>
                      </div>

                      {jobData &&
                        jobData.rating &&
                        jobData.rating.length > 0 && (
                          <div className={Styles.ratingSectionMain}>
                            <div className={Styles.ratingSection}>
                              <Rating
                                name="read-only"
                                value={jobData.rating[0].rating}
                                precision={0.5}
                                readOnly
                              />{" "}
                              <h5>{jobData.rating[0].rating}</h5>
                            </div>
                            <p>
                              {jobData.rating[0].review}
                              {/* Lorem Ipsum is simply dummy text of the printing
                              and typesetting industry. */}
                            </p>
                          </div>
                        )}
                    </Col>
                  </Row>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>

      <AssignDriverPopup
        assignDriverShow={assignDriverShow}
        AssignDriverHandleClose={AssignDriverHandleClose}
      />
    </>
  );
};

export default JobDetails;
