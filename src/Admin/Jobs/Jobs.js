import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import InputSearch from "../../Assests/Images/uil_search.png";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";
import Styles from "../Jobs/jobs.module.css";
import Pagination from "react-bootstrap/Pagination";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import { SlOptions } from "react-icons/sl";
import SwiftVanApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import Toster from "../../Utils/Toster";
import { jobPaymentStatus, jobCategory, jobStatus } from "../../mockData";
import { PiCurrencyGbpBold } from "react-icons/pi";
import { PAGE } from "../../Utils/Constant";
import ReactPaginate from "react-paginate";

const Jobs = () => {
  const { t } = useTranslation();
  const { userToken } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [jobList, setJobList] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [totalRecords, setTotalRecords] = useState();
  const [search, setSearch] = useState("");
  const [listFor, setListFor] = useState("");
  const [filterByDate, SetFilterByDate] = useState("");
  const [filterByCategory, SetFilterByCategory] = useState("");
  const [filterByJobStatus, SetFilterByJobStatus] = useState("");
  const [filterByTrackJob, SetFilterByTrackJob] = useState("");
  const [status, setStatus] = useState("");
  const itemsPerPage = PAGE.PAGE_COUNT;

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  // function for change category
  const ChangeCategory = (e) => {
    SetFilterByCategory(e.target.value);
  };

  // function for change status
  const statusChange = (e) => {
    setStatus(e.target.value);
  };

  // function for payment status
  const PaymentStatus = (e) => {
    SetFilterByJobStatus(e.target.value);
  };

  // function for handle search
  const hadleSearch = (e) => {
    setSearch(e.target.value);
  };

  async function getJobLists() {
    const data = await SwiftVanApi.getJobList(
      userToken,
      pageNumber,
      search,
      listFor,
      filterByDate,
      filterByCategory,
      filterByJobStatus,
      filterByTrackJob
    );
    if (data && data.code === STATUS_CODES.SUCCESS) {
      setJobList(data && data.data && data.data.jobList);
      setTotalRecords(data && data.data && data.data.jobListCount);
    } else if (
      data &&
      data.data &&
      data.data.code === STATUS_CODES.INVALID_TOKEN
    ) {
      dispatch(userLogoutClear());
      Toster(t("SESSION_EXPIRED"), "error");
      navigate("/");
    }
  }

  useEffect(() => {
    getJobLists();
  }, [pageNumber, search]);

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
            <div className="jobsMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("JOBS")}</h1>
                  <div className="topSearchMain">
                    <img src={InputSearch} />
                    <Form.Control
                      placeholder={`${t("SEARCH_BY_NAME_EMAIL")}`}
                      aria-label="Username"
                      aria-describedby="basic-addon1"
                      onChange={(e) => hadleSearch(e)}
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
                    <div className="DashboardTableInner">
                      <Table className="tabledashboard" striped responsive="md">
                        <thead>
                          <tr className="align-middle">
                            <th
                              className="tableThBg tablethleft dashboardTdSource leftsidepadding"
                              style={{ minWidth: "150px" }}
                            >
                              {t("SOURCE_LOCATION")}
                            </th>
                            <th
                              className="tableThBg dashboardTdSource"
                              style={{ minWidth: "160px" }}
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
                              style={{ minWidth: "70px" }}
                            >
                              {t("PAYMENT_STATUS")}
                            </th>
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "100px" }}
                            >
                              {t("STOPS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "100px" }}
                            >
                              {t("STATUS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "200px" }}
                            >
                              {t("CATEGORYTABLE")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "100px" }}
                            >
                              {t("AMOUNT")}
                            </th>
                            <th className="tableThBg tablethRight rightsidepadding">
                              {t("ACTION")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {jobList &&
                            jobList.length > 0 &&
                            jobList.map((item, index) => {
                              return (
                                <tr
                                  className="tableDashtd align-middle"
                                  key={index}
                                >
                                  <td className="dashboardTdSource leftsidepadding">
                                    {item.source_location}
                                  </td>
                                  <td className="dashboardTdSource">
                                    {item.destination_location}
                                  </td>
                                  <td className={Styles.tableDr}>
                                    {item.customer_first_name}&nbsp;
                                    {item.customer_last_name}
                                  </td>
                                  <td className={Styles.tableDr}>
                                    {item.driver_first_name}&nbsp;
                                    {item.driver_last_name}
                                  </td>
                                  <td
                                    className={Styles.tableDate}
                                    style={{ Color: "#000000" }}
                                  >
                                    {item.date}
                                  </td>
                                  <td style={{ color: item.Color }}>
                                    {item.payment_status == "pending" && (
                                      <div className="PendingClass">
                                        {t("PENDING")}
                                      </div>
                                    )}
                                    {item.payment_status == "success" && (
                                      <div className="activeClass">
                                        {t("SUCCESS")}
                                      </div>
                                    )}
                                  </td>
                                  <td className="tableTdStops text-center">
                                    {item.stops}
                                  </td>
                                  <td
                                    style={{
                                      color: item.StatusColor,
                                      cursor: "pointer",
                                    }}
                                    className={Styles.tableStatus}
                                  >
                                    {/* {item.track_status == "On the Way" && (
                                      <div className="PendingClass">
                                        {t("ON_THE_WAY")}
                                      </div>
                                    )}
                                    {item.track_status == "pickup" && (
                                      <div>
                                        {t("PICKUP")}
                                      </div>
                                    )}
                                    {item.track_status == "delivered" && (
                                      <div className="activeClass">
                                        {t("DELIVERED")}
                                      </div>
                                    )} */}
                                    {item.track_status
                                      ? item.track_status
                                      : "NA"}
                                  </td>
                                  <td className={Styles.tableCategory}>
                                    {item.name}
                                  </td>
                                  <td className={Styles.tableAmount}>
                                    {item.amount ? (
                                      <span>
                                        <PiCurrencyGbpBold />
                                        {item.amount}
                                      </span>
                                    ) : (
                                      "NA"
                                    )}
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
                                          <Dropdown.Item
                                            href="#/view"
                                            onClick={() => {
                                              navigate("/jobs/job-details");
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
                            })}
                        </tbody>
                      </Table>
                    </div>
                  </div>

                  {/* pagination */}
                  <div className="tablePaginationDash">
                    {totalRecords > itemsPerPage && (
                      <ReactPaginate
                        previousLabel="Previous"
                        nextLabel="Next"
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousLinkClassName="page-link"
                        nextLinkClassName="page-link"
                        breakLabel="..."
                        breakLinkClassName="page-link"
                        containerClassName="pagination"
                        activeClassName="active"
                        pageCount={Math.ceil(totalRecords / itemsPerPage)}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
                        onPageChange={handlePageChange}
                      />
                    )}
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

export default Jobs;
