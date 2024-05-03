import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Styles from "../Dashboard/dashboard.module.css";
import { Col, Row } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { useTranslation } from "react-i18next";
import Sidebar from "../Sidebar/Sidebar";
import { Dropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../Footer/Footer";
import { SlOptions } from "react-icons/sl";
import SwiftVanApi from "../../helpers/Api";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Toster from "../../Utils/Toster";
import ReactPaginate from "react-paginate";
import { PAGE } from "../../Utils/Constant";
import moment from "moment";
import Loader from "../../Validation/LoadingSpinner";
import { capitalizeFirstLetter } from "../../Utils/CapitalFirstLetter";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { calculateTotalAmountWithDiscount } from "../../Utils/CalculateAmountJob";
import { jobStatus, jobTrackingStatus } from "../../mockData";

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userToken } = useSelector((state) => state.user);
  const [dashboard, setDashboard] = useState("");
  const [dashboardList, setDashboardList] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalRecords, setTotalRecords] = useState();
  const itemsPerPage = PAGE.PAGE_COUNT;
  const [isLoading, setIsLoading] = useState(false);
  const [filterByTrackJob, setFilterByTrackJob] = useState("");
  const [filterByJobStatus, setFilterByJobStatus] = useState("");
  const [filterByCategory, setFilterByCategory] = useState("");
  const [categegory, setCategegory] = useState("");

  // function for handle pagination
  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  console.log("totalRecords", totalRecords);

  // function for change category
  const ChangeCategory = (e) => {
    setFilterByCategory(e.target.value);
  };

  // function for change tracking status
  const trackingStatus = (e) => {
    setFilterByTrackJob(e.target.value);
  };

  // function for change job status
  const JobStatusSet = (e) => {
    setFilterByJobStatus(e.target.value);
  };

  // function for get category list
  useEffect(() => {
    async function getCategoryList(id = "", level = "") {
      const details = await SwiftVanApi.getCategoryList(userToken, id, level);
      if (details && details.code === STATUS_CODES.SUCCESS) {
        setCategegory(details && details.data);
      } else if (
        details &&
        details.data &&
        details.data.code === STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
        navigate("/");
      }
    }
    getCategoryList();
  }, []);

  // function for get dashboard api calling
  useEffect(() => {
    async function getDashboardList() {
      const details = await SwiftVanApi.getDashboardData(userToken);
      if (details && details.code === STATUS_CODES.SUCCESS) {
        setDashboard(details && details.data);
      } else if (
        details &&
        details.data &&
        details.data.code === STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
        navigate("/");
      }
    }
    getDashboardList();
  }, []);

  // function for get job list
  // function for get job list
  async function getJobLists(reset = false) {
    setIsLoading(true);
    const data = await SwiftVanApi.getJobList(
      userToken,
      pageNumber,
      "",
      "",
      "",
      "",
      "",
      "",
      reset ? "" : filterByCategory,
      reset ? "" : filterByJobStatus,
      reset ? "" : filterByTrackJob
    );
    if (data && data.code === STATUS_CODES.SUCCESS) {
      const jobList = data && data.data && data.data.jobList;
      setDashboardList(jobList);

      // Filter jobList based on the current date
      const currentDate = new Date().toISOString().split("T")[0];
      const filteredJobList = jobList.filter((item) => {
        const itemDate = new Date(item.date).toISOString().split("T")[0];
        return itemDate === currentDate;
      });

      console.log("filteredJobList", filteredJobList);

      // Set the total number of records to the length of the filtered list
      setTotalRecords(filteredJobList.length);

      setIsLoading(false);
    } else if (
      data &&
      data.data &&
      data.data.code === STATUS_CODES.INVALID_TOKEN
    ) {
      dispatch(userLogoutClear());
      Toster(t("SESSION_EXPIRED"), "error");
      navigate("/");
      setIsLoading(false);
    }
  }

  function resetJobList() {
    setFilterByTrackJob("");
    setFilterByJobStatus("");
    setFilterByCategory("");
    setPageNumber(1);
    getJobLists(true);
  }

  function applyFilterCall() {
    setPageNumber(1);
    getJobLists();
  }

  useEffect(() => {
    getJobLists();
  }, [pageNumber]);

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

            <div className="adminPageInner_heading">
              {/* ----status_card---- */}
              <div className={Styles.dashboardCard}>
                <Row>
                  <Col lg={4} xl={4} md={6} sm={12}>
                    <div
                      className={Styles.dashboardCardInner}
                      style={{ backgroundColor: "#2FC2FE" }}
                    >
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="80"
                          height="80"
                          viewBox="0 0 80 80"
                          fill="none"
                        >
                          <path
                            d="M40 12.5C36.6848 12.5 33.5053 13.817 31.1611 16.1612C28.8169 18.5054 27.5 21.6848 27.5 25C27.5 28.3152 28.8169 31.4946 31.1611 33.8388C33.5053 36.183 36.6848 37.5 40 37.5C43.3152 37.5 46.4946 36.183 48.8388 33.8388C51.183 31.4946 52.5 28.3152 52.5 25C52.5 21.6848 51.183 18.5054 48.8388 16.1612C46.4946 13.817 43.3152 12.5 40 12.5ZM26.6666 44.1667C23.3514 44.1667 20.172 45.4836 17.8278 47.8278C15.4836 50.172 14.1666 53.3515 14.1666 56.6667V60.6267C14.1666 63.14 15.9866 65.28 18.4666 65.6833C32.7266 68.0133 47.2733 68.0133 61.5333 65.6833C62.7335 65.4879 63.8252 64.8719 64.6129 63.9455C65.4007 63.0191 65.8333 61.8427 65.8333 60.6267V56.6667C65.8333 53.3515 64.5163 50.172 62.1721 47.8278C59.8279 45.4836 56.6485 44.1667 53.3333 44.1667H52.2C51.5833 44.1667 50.97 44.2667 50.3866 44.4533L47.5 45.3967C42.6265 46.9874 37.3734 46.9874 32.5 45.3967L29.6133 44.4533C29.0288 44.2631 28.418 44.1664 27.8033 44.1667H26.6666Z"
                            fill="white"
                          />
                        </svg>
                      </span>
                      <h1>{dashboard.totalUsersCount}</h1>
                      <p>{t("USER")}</p>
                    </div>
                  </Col>
                  <Col lg={4} xl={4} md={6} sm={12}>
                    <div
                      className={Styles.dashboardCardInner}
                      style={{ backgroundColor: "#FF735C" }}
                    >
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="80"
                          height="80"
                          viewBox="0 0 80 80"
                          fill="none"
                        >
                          <path
                            d="M25.0001 15.8333C25.0001 15.105 32.5267 10 40.0001 10C47.4734 10 55.0001 15.105 55.0001 15.8333C55.0001 18.4333 54.7234 19.9733 54.4901 20.8117C54.3351 21.3617 53.8201 21.6667 53.2484 21.6667H26.7517C26.1801 21.6667 25.6651 21.3617 25.5101 20.8117C25.2767 19.9733 25.0001 18.4333 25.0001 15.8333ZM37.5001 15C37.058 15 36.6341 15.1756 36.3215 15.4882C36.009 15.8007 35.8334 16.2246 35.8334 16.6667C35.8334 17.1087 36.009 17.5326 36.3215 17.8452C36.6341 18.1577 37.058 18.3333 37.5001 18.3333H42.5001C42.9421 18.3333 43.366 18.1577 43.6786 17.8452C43.9911 17.5326 44.1667 17.1087 44.1667 16.6667C44.1667 16.2246 43.9911 15.8007 43.6786 15.4882C43.366 15.1756 42.9421 15 42.5001 15H37.5001ZM26.7301 32.03C21.1801 30.3133 22.5801 27.2467 24.6967 25H55.7667C57.4601 27.1633 58.3684 30.0817 53.2501 31.8283C53.4593 33.685 53.2759 35.565 52.7118 37.3463C52.1478 39.1275 51.2157 40.7704 49.9759 42.1683C48.7361 43.5661 47.2164 44.6878 45.5152 45.4606C43.8141 46.2334 41.9695 46.6401 40.1011 46.6541C38.2327 46.6682 36.3822 46.2895 34.6696 45.5424C32.957 44.7954 31.4205 43.6967 30.1598 42.3177C28.8991 40.9387 27.9423 39.3101 27.3514 37.5375C26.7606 35.7649 26.5489 33.888 26.7301 32.0283M39.5467 33.3317C43.9501 33.3317 47.3634 33.0983 49.9801 32.6917C50.0661 34.0505 49.8737 35.4126 49.4147 36.6945C48.9557 37.9764 48.2397 39.151 47.3107 40.1464C46.3817 41.1418 45.2592 41.9371 44.012 42.4833C42.7648 43.0296 41.4192 43.3154 40.0576 43.3232C38.6961 43.3311 37.3473 43.0608 36.0938 42.5289C34.8404 41.9971 33.7089 41.2148 32.7684 40.2302C31.828 39.2456 31.0986 38.0792 30.6248 36.8027C30.1511 35.5262 29.943 34.1664 30.0134 32.8067C32.4517 33.1433 35.5767 33.3317 39.5467 33.3317ZM54.0284 57.6667C52.5208 55.3147 50.4458 53.3797 47.9943 52.0399C45.5429 50.7002 42.7937 49.9987 40.0001 50C37.2052 49.9982 34.4549 50.6998 32.0024 52.0402C29.55 53.3806 27.4743 55.3167 25.9667 57.67C25.4072 56.8082 24.5479 56.1847 23.5551 55.92L20.3351 55.0583C19.2678 54.7722 18.1306 54.9217 17.1735 55.474C16.2165 56.0263 15.518 56.9361 15.2317 58.0033L13.9384 62.8333C13.7967 63.3619 13.7606 63.9132 13.832 64.4557C13.9035 64.9983 14.0811 65.5214 14.3547 65.9953C14.6283 66.4692 14.9926 66.8846 15.4268 67.2177C15.8609 67.5508 16.3565 67.7951 16.8851 67.9367L20.1034 68.8C20.6447 68.9458 21.21 68.9805 21.7651 68.9021C22.3202 68.8236 22.8537 68.6335 23.3334 68.3433C23.3347 68.7854 23.5116 69.2087 23.8251 69.5204C24.1386 69.832 24.563 70.0063 25.0051 70.005C25.4471 70.0037 25.8705 69.8268 26.1821 69.5133C26.4937 69.1998 26.6681 68.7754 26.6667 68.3333V66.6667C26.6667 66.0317 26.7117 65.4067 26.7967 64.795L35.4701 67.12C35.8727 67.9817 36.5127 68.7108 37.3151 69.2215C38.1175 69.7323 39.0489 70.0036 40.0001 70.0036C40.9512 70.0036 41.8826 69.7323 42.685 69.2215C43.4874 68.7108 44.1275 67.9817 44.5301 67.12L53.2034 64.795C53.2884 65.4067 53.3334 66.0317 53.3334 66.6667V68.3333C53.3312 68.7754 53.5047 69.2002 53.8157 69.5143C54.1267 69.8284 54.5497 70.0061 54.9917 70.0083C55.4338 70.0105 55.8586 69.8371 56.1727 69.5261C56.4868 69.2151 56.6645 68.792 56.6667 68.35C57.6001 68.91 58.7534 69.105 59.8884 68.8L63.1084 67.9383C63.637 67.7968 64.1325 67.5524 64.5667 67.2193C65.0008 66.8862 65.3651 66.4709 65.6388 65.997C65.9124 65.5231 66.09 64.9999 66.1614 64.4574C66.2328 63.9149 66.1967 63.3636 66.0551 62.835L64.7601 58.005C64.4738 56.9378 63.7753 56.028 62.8183 55.4757C61.8612 54.9234 60.724 54.7739 59.6567 55.06L56.4367 55.9217C55.4462 56.1854 54.5883 56.8081 54.0284 57.6667ZM27.6717 61.5767C28.5723 59.3996 30.0331 57.4997 31.9057 56.07C33.7783 54.6403 35.996 53.7317 38.3334 53.4367V60.285C37.5865 60.5499 36.913 60.9882 36.3684 61.5639C35.8237 62.1396 35.4233 62.8362 35.2001 63.5967L27.6717 61.5767ZM52.3284 61.5767C51.4277 59.3997 49.9669 57.4998 48.0943 56.0702C46.2217 54.6405 44.0041 53.7319 41.6667 53.4367V60.285C43.1734 60.8183 44.3501 62.0517 44.8001 63.5967L52.3284 61.5767ZM40.0001 66.6667C40.4421 66.6667 40.866 66.4911 41.1786 66.1785C41.4911 65.8659 41.6667 65.442 41.6667 65C41.6667 64.558 41.4911 64.134 41.1786 63.8215C40.866 63.5089 40.4421 63.3333 40.0001 63.3333C39.558 63.3333 39.1341 63.5089 38.8215 63.8215C38.509 64.134 38.3334 64.558 38.3334 65C38.3334 65.442 38.509 65.8659 38.8215 66.1785C39.1341 66.4911 39.558 66.6667 40.0001 66.6667Z"
                            fill="white"
                          />
                        </svg>
                      </span>
                      <h1>{dashboard.totalDriversCount}</h1>
                      <p>{t("DRIVER")}</p>
                    </div>
                  </Col>
                  <Col lg={4} xl={4} md={6} sm={12}>
                    <div
                      className={Styles.dashboardCardInner}
                      style={{ backgroundColor: "#6931DF" }}
                    >
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="80"
                          height="80"
                          viewBox="0 0 80 80"
                          fill="none"
                        >
                          <path
                            d="M58.5933 14.7737L51.9267 11.2737C46.0734 8.20366 43.1467 6.66699 40 6.66699C36.8534 6.66699 33.9267 8.20033 28.0734 11.2737L27.0034 11.837L56.7467 28.8337L70.1334 22.1337C67.98 19.6937 64.5067 17.8703 58.5933 14.767V14.7737ZM72.4933 26.547L59.1667 33.2137V43.3337C59.1667 43.9967 58.9033 44.6326 58.4345 45.1014C57.9656 45.5703 57.3297 45.8337 56.6667 45.8337C56.0036 45.8337 55.3678 45.5703 54.8989 45.1014C54.4301 44.6326 54.1667 43.9967 54.1667 43.3337V35.7137L42.5 41.547V73.0137C44.8934 72.417 47.6167 70.9903 51.9267 68.727L58.5933 65.227C65.7633 61.4637 69.35 59.5837 71.3434 56.2003C73.3334 52.8203 73.3334 48.6103 73.3334 40.2003V39.8103C73.3334 33.5003 73.3334 29.5537 72.4933 26.547ZM37.5 73.0137V41.547L7.50669 26.547C6.66669 29.5537 6.66669 33.5003 6.66669 39.8037V40.1937C6.66669 48.6103 6.66669 52.8203 8.65669 56.2003C10.65 59.5837 14.2367 61.467 21.4067 65.2303L28.0734 68.727C32.3834 70.9903 35.1067 72.417 37.5 73.0137ZM9.86669 22.137L40 37.2037L51.37 31.5203L21.75 14.5937L21.4067 14.7737C15.4967 17.8737 12.02 19.697 9.86669 22.1403V22.137Z"
                            fill="white"
                          />
                        </svg>
                      </span>
                      <h1>{dashboard.totalJobsCount}</h1>
                      <p>{t("JOBS")}</p>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* ---userDetail---dropdown-dateall */}
              <div className="UserDetailDropMenu">
                <Row xs={1} sm={2} md={2} lg={3} xl={4}>
                  <Col className="mb-3">
                    <Form.Label>{t("JOB_TRACK")}</Form.Label>
                    <Form.Select
                      className="inputDrop"
                      aria-label="Default select example"
                      type="date"
                      value={filterByTrackJob}
                      onChange={(value) => trackingStatus(value)}
                    >
                      <option key={0} value="">
                        {t("SELECT_STATUS")}{" "}
                      </option>
                      {jobTrackingStatus.map((item, index) => {
                        return (
                          <option key={index + 1} value={item.value}>
                            {item.text}
                          </option>
                        );
                      })}
                    </Form.Select>
                  </Col>

                  <Col className="mb-3" xl={3}>
                    <Form.Label>{t("PAYMENT_STATUS")}</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      className="inputDrop"
                      value={filterByJobStatus}
                      onChange={(value) => JobStatusSet(value)}
                    >
                      <option key={0} value="">
                        {t("SELECT_PAYMENT_STATUS")}
                      </option>
                      {jobStatus.map((item, index) => {
                        return (
                          <option key={index + 1} value={item.value}>
                            {" "}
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
                      <option key={0} value="">
                        {t("SELECT_CATEGORY")}
                      </option>
                      {categegory &&
                        categegory.length > 0 &&
                        categegory.map((item, index) => {
                          return (
                            <option key={index + 1} value={item.id}>
                              {item.name}
                            </option>
                          );
                        })}
                    </Form.Select>
                  </Col>

                  <Col className="mb-3 " xs={12} sm={6} md={6} lg={5}>
                    <div className="userDetailsBtn">
                      <button
                        className="filterBtn"
                        onClick={() => applyFilterCall()}
                      >
                        {t("APPLY_FILTER")}
                      </button>
                      <button
                        className="resetBtn"
                        onClick={() => resetJobList()}
                      >
                        {t("RESET")}
                      </button>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* table */}
              <div className="tableMainSection">
                <div className="tableMainInner">
                  <div>
                    <h2>{t("CURRENT_JOB")}</h2>
                  </div>
                  <div className="tableBootomScroll">
                    <div className="DashboardTableInner">
                      <Table className="tabledashboard" striped responsive="lg">
                        <thead>
                          <tr className="align-middle">
                            <th
                              className="tableThBg tablethleft leftsidepadding"
                              style={{ minWidth: "300px" }}
                            >
                              {t("SOURCE_LOCATION")}
                            </th>
                            <th
                              className="tableThBg "
                              style={{ minWidth: "300px" }}
                            >
                              {t("DESTINATION_LOCATION")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "150px" }}
                            >
                              {t("CUSTOMER")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "150px" }}
                            >
                              {t("DRIVER")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "110px" }}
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
                              className="tableThBg text-center"
                              style={{ minWidth: "80px" }}
                            >
                              {t("STOPS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "120px" }}
                            >
                              {t("JOB_TRACK")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "200px" }}
                            >
                              {t("CATEGORYTABLE")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "120px" }}
                            >
                              {t("COMMISSION")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "120px" }}
                            >
                              {t("AMOUNT")}
                            </th>
                            <th className="tableThBg tablethRight rightsidepadding">
                              {t("ACTION")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardList && dashboardList.length > 0 ? (
                            dashboardList
                              .filter((item) => {
                                // Extract the date from the item and compare it with the current date
                                const itemDate = new Date(item.date)
                                  .toISOString()
                                  .split("T")[0];
                                const currentDate = new Date()
                                  .toISOString()
                                  .split("T")[0];
                                return itemDate === currentDate; // Filter only items with the current date
                              })
                              .map((item, index) => {
                                return (
                                  <tr
                                    className="tableDashtd align-middle "
                                    key={index}
                                  >
                                    <td className="dashboardTdSource leftsidepadding">
                                      <div className="tableTextThreeLine">
                                        {item && item.source_location ? (
                                          <>
                                            {capitalizeFirstLetter(
                                              item && item.source_location
                                            )}
                                          </>
                                        ) : (
                                          "NA"
                                        )}
                                      </div>
                                    </td>
                                    <td className="dashboardTdSource">
                                      <div className="tableTextThreeLine">
                                        {item && item.destination_location ? (
                                          <>
                                            {capitalizeFirstLetter(
                                              item && item.destination_location
                                            )}
                                          </>
                                        ) : (
                                          "NA"
                                        )}
                                      </div>
                                    </td>
                                    <td className="textUpperLatter tableTextStartTop">
                                      {item && item.customer_first_name ? (
                                        <>
                                          {item && item.customer_first_name}
                                          &nbsp;
                                          {item && item.customer_last_name}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>
                                    <td className="textUpperLatter tableTextStartTop">
                                      {item && item.driver_first_name ? (
                                        <>
                                          {item && item.driver_first_name}&nbsp;
                                          {item && item.driver_last_name}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>
                                    <td
                                      className={Styles.tableDate}
                                      style={{ Color: "#000000" }}
                                    >
                                      {item && item.date ? (
                                        <>
                                          {moment(item && item.date).format(
                                            "DD/MM/YYYY"
                                          )}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>
                                    <td className={Styles.tableStatus}>
                                      {item && item.job_status ? (
                                        <>
                                          {item &&
                                            item.job_status == "pending" && (
                                              <div className="PendingClass">
                                                {t("PENDING")}
                                              </div>
                                            )}
                                          {item &&
                                            item.job_status == "inprogress" && (
                                              <div>{t("INPROGRESS")}</div>
                                            )}
                                          {item &&
                                            item.job_status == "complete" && (
                                              <div className="activeClass">
                                                {t("COMPLETE")}
                                              </div>
                                            )}
                                          {item &&
                                            item.job_status ==
                                              "cancel_by_admin" && (
                                              <div className="InactiveClass">
                                                {t("CANCEL_ADMIN")}
                                              </div>
                                            )}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>

                                    <td className="tableTdStops text-center">
                                      {item && item.stops}
                                    </td>
                                    <td className={Styles.tableStatus}>
                                      {item && item.track_status ? (
                                        <>
                                          {item &&
                                            item.track_status ==
                                              "on-the-way" && (
                                              <div className="PendingClass">
                                                {t("ON_THE_WAY")}
                                              </div>
                                            )}
                                          {item &&
                                            item.track_status == "pickup" && (
                                              <div>{t("PICKUP")}</div>
                                            )}
                                          {item &&
                                            item.track_status ==
                                              "delivered" && (
                                              <div className="activeClass">
                                                {t("DELIVERED")}
                                              </div>
                                            )}
                                          {item &&
                                            item.track_status == "start" && (
                                              <div className="PendingClass">
                                                {t("START")}
                                              </div>
                                            )}
                                          {item &&
                                            item.track_status == "reached" && (
                                              <div className="activeClass">
                                                {t("REACHED")}
                                              </div>
                                            )}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>
                                    <td className={Styles.tableCategory}>
                                      {item && item.name ? item.name : "NA"}
                                    </td>
                                    <td className={Styles.tableAmount}>
                                      {item && item.payment_summary ? (
                                        <span
                                          className={Styles.currencySize}
                                          key={index}
                                        >
                                          <span
                                            className={Styles.currancySymbol}
                                          >
                                            {item &&
                                              item.payment_summary[0]
                                                .currency_symbol}
                                          </span>

                                          {parseFloat(
                                            calculateTotalAmountWithDiscount(
                                              item,
                                              "commission"
                                            )
                                          ).toFixed(2)}
                                        </span>
                                      ) : (
                                        "NA "
                                      )}
                                    </td>
                                    <td className={Styles.tableAmount}>
                                      {item && item.amount ? (
                                        <span className={Styles.currencySize}>
                                          <span
                                            className={Styles.currancySymbol}
                                          >
                                            {item &&
                                              item.payment_summary[0]
                                                .currency_symbol}
                                          </span>
                                          {parseFloat(
                                            item && item.amount
                                          ).toFixed(2)}
                                        </span>
                                      ) : (
                                        "NA "
                                      )}
                                    </td>
                                    <td className="text-center tableTextStartTop rightsidepadding">
                                      <div className="TableDropdown">
                                        <Dropdown>
                                          <Dropdown.Toggle
                                            type=""
                                            id="dropdown-basic"
                                          >
                                            <div className="optionListNew">
                                              <SlOptions />
                                            </div>
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu className="dropDownOnlyOneList">
                                            <Dropdown.Item
                                              onClick={() => {
                                                navigate(
                                                  `/jobs/job-details/${item.id}`
                                                );
                                              }}
                                            >
                                              {t("VIEW_DROPDOWN")}
                                            </Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })
                          ) : (
                            <tr>
                              <td colSpan="7" className="centeredCell">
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
                  {/* pagination */}
                  <div className="tablePaginationDash">
                    {totalRecords > itemsPerPage && (
                      <ReactPaginate
                        previousLabel={<MdKeyboardArrowLeft />}
                        nextLabel={<MdKeyboardArrowRight />}
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousLinkClassName="page-link"
                        nextLinkClassName="page-link"
                        breakLinkClassName="page-link"
                        containerClassName="pagination"
                        activeClassName="active"
                        pageCount={Math.ceil(totalRecords / itemsPerPage)}
                        breakLabel={<span className="page-link">...</span>}
                        marginPagesDisplayed={0}
                        pageRangeDisplayed={
                          window.innerWidth > 768 ? 10 : 2 // Adjust breakpoint as per your design
                        }
                        onPageChange={handlePageChange} // Update this function to handle pagination based on current date
                      />
                    )}

                    {/* pageRangeDisplayed={1} */}
                    {/* onPageChange={handlePageChange} */}
                    {/* /> */}
                    {/* )} */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Dashboard;
