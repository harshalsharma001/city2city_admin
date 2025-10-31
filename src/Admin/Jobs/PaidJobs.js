import { useEffect, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";
import Styles from "../Jobs/jobs.module.css";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import { SlOptions } from "react-icons/sl";
import SwiftVanApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import Toster from "../../Utils/Toster";
import { LIST_FOR, PAGE } from "../../Utils/Constant";
import ReactPaginate from "react-paginate";
import moment from "moment";
import { capitalizeFirstLetter } from "../../Utils/CapitalFirstLetter";
import Loader from "../../Validation/LoadingSpinner";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import dayjs from "dayjs";
import { calculateTotalAmountWithDiscount } from "../../Utils/CalculateAmountJob";
import { Space } from "antd";
import { RangePicker, rangePresets } from "../../Utils/DateRange";

const PaidJobs = () => {
  const { t } = useTranslation();
  const { userToken } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [jobList, setJobList] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalRecords, setTotalRecords] = useState();
  const [filterByStartDate, setFilterByStartDate] = useState(null);
  const [filterByEndDate, setFilterByEndDate] = useState(null);
  const itemsPerPage = PAGE.PAGE_COUNT;
  const [isLoading, setIsLoading] = useState(false);

  const [driverList, setDriverList] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState("");

  const handleDateRangeChange = (dates) => {
    if (!dates) {
      setFilterByStartDate(null);
      setFilterByEndDate(null);
      return;
    }

    const [start, end] = dates;
    setFilterByStartDate(start);
    setFilterByEndDate(end);
  };

  // function for get driver list api calling
  async function getDriverList(reset = false) {
    setIsLoading(true);
    const details = await SwiftVanApi.getDriverList(
      userToken,
      pageNumber,
      "",
      "",
      "",
      "",
      1
    );
    setIsLoading(false);
    if (details && details.code === STATUS_CODES.SUCCESS) {
      setDriverList(details && details.data && details.data.driverList);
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

  useEffect(() => {
    getDriverList();
  }, [pageNumber]);

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  // function for get job list
  async function getJobLists(reset = false) {
    setIsLoading(true);

    let formattedStartDate = "";
    let formattedEndDate = "";

    if (!reset && filterByStartDate && filterByEndDate) {
      formattedStartDate = dayjs(filterByStartDate).format("YYYY-MM-DD");
      formattedEndDate = dayjs(filterByEndDate).format("YYYY-MM-DD");
    }
    const data = await SwiftVanApi.getJobList(
      userToken,
      pageNumber,
      "",
      selectedDriver ? LIST_FOR.DRIVER : "",
      selectedDriver,
      "",
      formattedStartDate,
      formattedEndDate,
      "",
      "complete",
      "",
      "release_payment"
    );
    if (data && data.code === STATUS_CODES.SUCCESS) {
      setJobList(data && data.data && data.data.jobList);
      setTotalRecords(data && data.data && data.data.jobListCount);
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
    } else {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getJobLists();
  }, [pageNumber, selectedDriver, filterByStartDate, filterByEndDate]);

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
              <div className="jobsMainSection">
                {/*---search-section---*/}
                <div className="topSearchSection">
                  <div className="topSearchSectionInner">
                    <h1> {t("Paid Jobs")}</h1>
                  </div>
                </div>

                {/* ---userDetail---dropdown-dateall */}
                <div className="UserDetailDropMenu">
                  <Row xs={1} sm={1} md={2} lg={2} xl={4}>
                    <Col className="mb-3" xl={3}>
                      <Form.Label>{t("DRIVER")}</Form.Label>
                      <Form.Select
                        aria-label="Default select example"
                        className="inputDrop"
                        value={selectedDriver}
                        onChange={(e) => {
                          setSelectedDriver(e.target.value);
                        }}
                      >
                        <option key={0} value="">
                          {t("Select Driver")}
                        </option>
                        {driverList &&
                          driverList.length > 0 &&
                          driverList.map((item, index) => {
                            return (
                              <option key={index + 1} value={item.id}>
                                {item.first_name} {item.last_name}
                              </option>
                            );
                          })}
                      </Form.Select>
                    </Col>
                    <Col className="mb-3" xl={3}>
                      <Form.Label>{t("DATE")}</Form.Label>
                      <Form.Group className={Styles.selectDateRange}>
                        <Space
                          direction="vertical"
                          size={12}
                          style={{ width: "100%" }}
                        >
                          <RangePicker
                            inputReadOnly={true}
                            className="ant-picker-outlined"
                            presets={rangePresets}
                            value={[filterByStartDate, filterByEndDate]}
                            onChange={handleDateRangeChange}
                            format="DD/MM/YYYY"
                          />
                        </Space>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>

                {/* table */}
                <div className="tableMainSection">
                  <div className="tableMainInner">
                    <div className="tableBootomScroll">
                      <div className="DashboardTableInner">
                        <Table
                          className="tabledashboard"
                          striped
                          responsive="lg"
                        >
                          <thead>
                            <tr className="align-middle">
                              <th
                                className="tableThBg  "
                                style={{
                                  minWidth: "300px",
                                }}
                              >
                                {t("SOURCE_LOCATION")}
                              </th>
                              <th
                                className="tableThBg "
                                style={{
                                  minWidth: "300px",
                                }}
                              >
                                {t("DESTINATION_LOCATION")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "150px",
                                }}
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
                                style={{
                                  minWidth: "100px",
                                }}
                              >
                                {t("DATE")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "150px",
                                }}
                              >
                                {t("Complete Date")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "150px",
                                }}
                              >
                                {t("Paid Date")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "100px",
                                }}
                              >
                                {t("PAYMENT_STATUS")}
                              </th>
                              <th
                                className="tableThBg text-center"
                                style={{
                                  minWidth: "80px",
                                }}
                              >
                                {t("STOPS")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "120px",
                                }}
                              >
                                {t("COMMISSION")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{
                                  minWidth: "120px",
                                }}
                              >
                                {t("AMOUNT")}
                              </th>
                              <th className="tableThBg tablethRight rightsidepadding">
                                {t("ACTION")}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {jobList && jobList.length > 0 ? (
                              jobList.map((item, index) => {
                                return (
                                  <tr
                                    className="tableDashtd align-middle"
                                    key={index}
                                  >
                                    <td className="dashboardTdSource ">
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
                                      style={{
                                        Color: "#000000",
                                      }}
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
                                    <td
                                      className={Styles.tableDate}
                                      style={{
                                        Color: "#000000",
                                      }}
                                    >
                                      {item && item.job_complete_date ? (
                                        <>
                                          {moment(
                                            item && item.job_complete_date
                                          ).format("DD/MM/YYYY")}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>
                                    <td
                                      className={Styles.tableDate}
                                      style={{
                                        Color: "#000000",
                                      }}
                                    >
                                      {/* {item && item.job_complete_date ? (
                                        <>
                                          {moment(
                                            item && item.job_complete_date
                                          ).format("DD/MM/YYYY")}
                                        </>
                                      ) : (
                                        "NA"
                                      )} */}
                                      NA
                                    </td>
                                    <td
                                      className={`${Styles.tableStatus} textUpperLatter`}
                                    >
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
                                          {item &&
                                            item.job_status ==
                                              "cancel_customer" && (
                                              <div className="InactiveClass">
                                                {t("CANCEL_CUSTOMER")}
                                              </div>
                                            )}
                                          {item &&
                                            item.job_status ==
                                              "cancel_driver" && (
                                              <div className="InactiveClass">
                                                {t("CANCEL_DRIVER")}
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
                                    <td className={Styles.tableAmount}>
                                      {item && item.payment_summary ? (
                                        <span>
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
                                      {(item &&
                                        item.payment_summary[0]?.amount) ||
                                      item.payment_summary[0]?.admin_amount ? (
                                        <span>
                                          <span
                                            className={Styles.currancySymbol}
                                          >
                                            {item &&
                                              item.payment_summary[0]
                                                .currency_symbol}
                                          </span>
                                          {parseFloat(
                                            (item &&
                                              item.payment_summary[0]
                                                .admin_amount) ||
                                              item.payment_summary[0].amount
                                          ).toFixed(2)}
                                        </span>
                                      ) : (
                                        "NA "
                                      )}
                                    </td>
                                    <td className="text-center tableTextStartTop rightsidepadding">
                                      <div className="TableDropdown">
                                        <Dropdown>
                                          <Dropdown.Toggle id="dropdown-basic">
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
                          forcePage={pageNumber - 1}
                          pageRangeDisplayed={window.innerWidth > 768 ? 10 : 2}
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
    </>
  );
};

export default PaidJobs;
