import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import Sidebar from "../Sidebar/Sidebar";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import InputSearch from "../../Assests/Images/uil_search.png";
import {
  dashboardTable,
  jobCategory,
  jobPaymentStatus,
  jobStatus,
} from "../../mockData";
import Pagination from "react-bootstrap/Pagination";
import { Col, Row } from "react-bootstrap";
import Styles from "../User/UserDetails.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import SwiftVanApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { useDispatch, useSelector } from "react-redux";
import { SlOptions } from "react-icons/sl";

const UserDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userToken } = useSelector((state) => state.user);
  const { id } = useParams();
  const [userData, setUserData] = useState("");
  const [status, setStatus] = useState("");
  const [filterByCategory, setFilterByCategory] = useState("");
  const [filterByJobStatus, setFilterByJobStatus] = useState("");

  // function for change category
  const ChangeCategory = (e) => {
    setFilterByCategory(e.target.value);
  };

  // function for change status
  const statusChange = (e) => {
    setStatus(e.target.value);
  };

  // function for payment status
  const PaymentStatus = (e) => {
    setFilterByJobStatus(e.target.value);
  };

  // function for get user details api calling
  async function getUserDetails() {
    let requestData = new FormData();
    requestData.append("customer_id", id);
    const details = await SwiftVanApi.userDetails(requestData, userToken);
    const msg = details && details.data && details.data.message;
    const ResponseCode =
      STATUS_MSG[details && details.data && details.data.code];
    if (details && details.code === STATUS_CODES.SUCCESS) {
      setUserData(details && details.data && details.data.customerData);
    } else if (
      details &&
      details.data &&
      details.data.code === STATUS_CODES.INVALID_TOKEN
    ) {
      dispatch(userLogoutClear());
      Toster(t("SESSION_EXPIRED"), "error");
      navigate("/");
    } else {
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
    getUserDetails();
  }, []);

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

          <div className="adminPageInner_heading">
            <div className="userDetailMain">
              {/* ---userDetail--BackBtn---- */}
              <div className="userDetailsBackBtn">
                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate("/user");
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
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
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
                <h1>{t("USER_DETAILS")}</h1>
              </div>

              {/* ---userDetail--profile---- */}
              <div className="userDetailsProfile">
                <div className="userDetailsProfileInner">
                  <div className="driverDetailsImg">
                    <img src={userData.profile_image} alt="profile-image" />
                  </div>
                  <h1>
                    {userData.first_name} {userData.last_name}
                  </h1>
                  <p>{userData.email}</p>
                  <h5>
                    {" "}
                    {userData.dial_code && !userData.dial_code.includes("+")
                      ? `+${userData.dial_code}`
                      : `${userData.dial_code}`}{" "}
                    {userData.phone_number}
                  </h5>
                </div>
              </div>

              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("JOB_LIST")}</h1>
                  <div className="topSearchMain">
                    <img src={InputSearch} alt="" />
                    <Form.Control
                      placeholder={`${t("SEARCH_BY_NAME_EMAIL")}`}
                      aria-label="Username"
                      aria-describedby="basic-addon1"
                    />
                  </div>
                </div>
              </div>

              {/* ---userDetail---dropdown-dateall */}
              <div className="UserDetailDropMenu">
                <Row xs={1} sm={2} md={2} lg={3} xl={5}>
                  <Col className="mb-3">
                    <Form.Label>{t("DATE")}</Form.Label>
                    <Form.Group>
                      <Form.Control
                        type="date"
                        name="order"
                        className={Styles.userDetailsDate}
                        placeholder={t("SELECT_DELIVERY_DATE")}
                        autoComplete="off"
                      />
                    </Form.Group>
                  </Col>

                  <Col className="mb-3">
                    <Form.Label>{t("STATUS")}</Form.Label>
                    <Form.Select
                      className="inputDrop"
                      aria-label="Default select example"
                      type="date"
                      value={status}
                      onChange={(value) => statusChange(value)}
                    >
                      <option key={0} hidden>
                        {t("SELECT_STATUS")}{" "}
                      </option>
                      {jobStatus.map((item, index) => {
                        return (
                          <option key={index + 1} value={item.value}>
                            {item.text}
                          </option>
                        );
                      })}
                    </Form.Select>
                  </Col>

                  <Col className="mb-3">
                    <Form.Label>{t("PAYMENT_STATUS")}</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      className="inputDrop"
                      value={filterByJobStatus}
                      onChange={(value) => PaymentStatus(value)}
                    >
                      <option key={0} hidden>
                        {t("SELECT_PAYMENT_STATUS")}
                      </option>
                      {jobPaymentStatus.map((item, index) => {
                        return (
                          <option key={index + 1} value={item.value}>
                            {item.text}
                          </option>
                        );
                      })}
                    </Form.Select>
                  </Col>

                  <Col className="mb-3">
                    <Form.Label>{t("CATEGORY")}</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      className="inputDrop"
                      value={filterByCategory}
                      onChange={(value) => ChangeCategory(value)}
                    >
                      <option key={0} hidden>
                        {t("SELECT_CATEGORY")}
                      </option>
                      {jobCategory.map((item, index) => {
                        return (
                          <option key={index + 1} value={item.value}>
                            {item.text}
                          </option>
                        );
                      })}
                    </Form.Select>
                  </Col>

                  <Col className="mb-3">
                    <div className="userDetailsBtn">
                      <button className="filterBtn">{t("APPLY_FILTER")}</button>
                      <button className="resetBtn">{t("RESET")}</button>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* table */}
              <div className="tableMainSection">
                <div className="tableMainInner">
                  <div className="tableBootomScroll">
                    <div className="userDetailsTable">
                      <Table className="tabledashboard" striped responsive="md">
                        <thead>
                          <tr className="align-middle">
                            <th
                              className="tableThBg tablethleft dashboardTdSource leftsidepadding"
                              style={{ minWidth: "300px" }}
                            >
                              {t("SOURCE_LOCATION")}
                            </th>
                            <th
                              className="tableThBg dashboardTdSource"
                              style={{ minWidth: "300px" }}
                            >
                              {t("DESTINATION_LOCATION")}
                            </th>

                            <th
                              className="tableThBg"
                              style={{ minWidth: "150px" }}
                            >
                              {t("DRIVER")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "100px" }}
                            >
                              {t("DATE")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "100px" }}
                            >
                              {t("PAYMENT_STATUS")}
                            </th>
                            <th
                              className="tableThBg text-center "
                              style={{ minWidth: "100px" }}
                            >
                              {t("STOPS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "150px" }}
                            >
                              {t("STATUS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "150px" }}
                            >
                              {t("AMOUNT")}
                            </th>
                            <th className="tableThBg tablethRight rightsidepadding">
                              {t("ACTION")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardTable.map((item, index) => {
                            return (
                              <tr
                                className="tableDashtd align-middle"
                                key={index}
                              >
                                <td className="dashboardTdSource leftsidepadding">
                                  {item.SourceLocation}
                                </td>
                                <td className="dashboardTdSource">
                                  {item.DestinationLocation}
                                </td>

                                <td className={Styles.tableDr}>
                                  {item.Driver}
                                </td>
                                <td
                                  className={Styles.tableDate}
                                  style={{ Color: "#000000" }}
                                >
                                  {item.Date}
                                </td>
                                <td
                                  className={Styles.paymentStatus}
                                  style={{ color: item.Color }}
                                >
                                  {item.PaymentStatus}
                                </td>
                                <td className="tableTdStops text-center">
                                  {item.Stops}
                                </td>
                                <td
                                  style={{ color: item.StatusColor }}
                                  className={Styles.tableStatu}
                                >
                                  {item.Status}
                                </td>

                                <td className={Styles.tableAmount}>
                                  {item.Amount}
                                </td>
                                <td className="text-center rightsidepadding">
                                  <div className="TableDropdown">
                                    <Dropdown>
                                      <Dropdown.Toggle id="dropdown-basic">
                                        <div className="optionList">
                                          <SlOptions />
                                        </div>
                                      </Dropdown.Toggle>

                                      <Dropdown.Menu>
                                        <Dropdown.Item href="#/action-1">
                                          {t("EDIT_DROPDOWN")}
                                        </Dropdown.Item>
                                        <Dropdown.Item href="#/action-2">
                                          {t("DELETE_DROPDOWN")}
                                        </Dropdown.Item>
                                        <Dropdown.Item href="#/action-3">
                                          {t("VIEW_DROPDOWN")}
                                        </Dropdown.Item>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </Table>
                    </div>
                  </div>
                  {/* pagination */}
                  <div className="tablePaginationDash">
                    <Pagination>
                      <div className="paginationPrev">
                        <span>
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 22 22"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M14.7221 2.25024C14.9799 2.50809 15.1247 2.85776 15.1247 3.22236C15.1247 3.58696 14.9799 3.93664 14.7221 4.19449L7.91588 11.0007L14.7221 17.807C14.9726 18.0663 15.1112 18.4136 15.1081 18.7742C15.1049 19.1347 14.9603 19.4796 14.7054 19.7345C14.4504 19.9894 14.1056 20.134 13.7451 20.1372C13.3845 20.1403 13.0372 20.0017 12.7779 19.7512L4.99951 11.9729C4.74173 11.715 4.59692 11.3653 4.59692 11.0007C4.59692 10.6361 4.74173 10.2865 4.99951 10.0286L12.7779 2.25024C13.0357 1.99246 13.3854 1.84766 13.75 1.84766C14.1146 1.84766 14.4643 1.99246 14.7221 2.25024Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                      </div>
                      {/* <Pagination.Prev /> */}
                      <div className="PaginationDashInner">
                        <p>
                          1<span>/8</span>
                        </p>
                      </div>
                      {/* <Pagination.Item active>{1}</Pagination.Item> */}
                      <div className="paginationNext">
                        <span>
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 22 22"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7.27787 19.7498C7.0201 19.4919 6.87529 19.1422 6.87529 18.7776C6.87529 18.413 7.0201 18.0634 7.27787 17.8055L14.0841 10.9993L7.27787 4.19301C7.0274 3.93368 6.88881 3.58636 6.89194 3.22583C6.89508 2.86531 7.03968 2.52045 7.29462 2.26551C7.54956 2.01057 7.89442 1.86597 8.25494 1.86283C8.61546 1.8597 8.96279 1.99829 9.22212 2.24876L17.0005 10.0271C17.2583 10.285 17.4031 10.6347 17.4031 10.9993C17.4031 11.3639 17.2583 11.7135 17.0005 11.9714L9.22212 19.7498C8.96427 20.0075 8.6146 20.1523 8.25 20.1523C7.88539 20.1523 7.53572 20.0075 7.27787 19.7498Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                      </div>
                      {/* <Pagination.Next /> */}
                    </Pagination>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserDetails;
