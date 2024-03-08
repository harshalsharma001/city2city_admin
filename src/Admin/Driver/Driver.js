import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import InputSearch from "../../Assests/Images/uil_search.png";
import { useTranslation } from "react-i18next";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";
import { driverStatus } from "../../mockData";
import Table from "react-bootstrap/Table";
import { useNavigate } from "react-router-dom";
import Styles from "../Driver/Driver.module.css";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import SwiftVanApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import ReactPaginate from "react-paginate";
import Toster from "../../Utils/Toster";
import { PAGE } from "../../Utils/Constant";

const Driver = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const itemsPerPage = PAGE.PAGE_COUNT;

  const { userToken } = useSelector((state) => state.user);
  const [driverList, setDriverList] = useState();
  const [totalRecords, setTotalRecords] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const statusChange = (e) => {
    setStatus(e.target.value);
  };

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  const hadleSearch = (e) => {
    setSearch(e.target.value);
  };

  // function for get driver list api calling
  async function getDriverList(reset = false) {
    const details = await SwiftVanApi.getDriverList(
      userToken,
      pageNumber,
      search,
      reset == true ? "" : status
    );
    if (details && details.code === STATUS_CODES.SUCCESS) {
      setDriverList(details && details.data && details.data.driverList);
      setTotalRecords(details && details.data && details.data.driverCount);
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
  }, [pageNumber, search]);

  function resetDriverList() {
    setStatus("");
    setSearch("");
    getDriverList(true);
  }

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
            <div className="driverMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("DRIVER")}</h1>
                  <div className="topSearchMain">
                    <img src={InputSearch} alt="" />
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
                <Row xs={1} sm={2} md={2} lg={2} xl={4}>
                  <Col className="mb-3">
                    <Form.Label>{t("RATING")}</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      className="inputDrop"
                    >
                      <option>{t("SELECT_RATING")}</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </Col>

                  <Col className="mb-3">
                    <Form.Label>{t("DOCUMENT_VERIFICATION")}</Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      className="inputDrop"
                      value={status}
                      onChange={(value) => statusChange(value)}
                    >
                      <option key={0} hidden>
                        Select
                      </option>
                      {driverStatus.map((item, index) => {
                        return (
                          <>
                            <option key={index + 1} value={item.value}>
                              {item.text}
                            </option>
                          </>
                        );
                      })}
                    </Form.Select>
                  </Col>

                  <Col className={Styles.colRemoveResponsive}></Col>

                  <Col className="mb-3">
                    <div className="userDetailsBtn">
                      <button
                        className="filterBtn"
                        onClick={() => getDriverList()}
                      >
                        {t("APPLY_FILTER")}
                      </button>
                      <button
                        className="resetBtn"
                        onClick={() => {
                          resetDriverList();
                        }}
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
                  <div className="tableBootomScroll">
                    <div className="DriverTableInner">
                      <Table striped responsive="lg">
                        <thead>
                          <tr className="align-middle">
                            <th className="tableThBg tablethleft text-center">
                              {t("IMG")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "180px" }}
                            >
                              {t("NAME")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "220px" }}
                            >
                              {t("EMAIL")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "180px" }}
                            >
                              {t("CONTACT_NUMBER")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "80px" }}
                            >
                              {t("JOBS")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "80px" }}
                            >
                              {t("RATING")}
                            </th>
                            <th
                              className="tableThBg"
                              style={{ minWidth: "180px" }}
                            >
                              {t("DOCUMENT_VERIFICATION")}
                            </th>
                            <th className="tableThBg tablethRight text-center">
                              {t("ACTION")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {driverList &&
                            driverList.length > 0 &&
                            driverList.map((item, index) => {
                              return (
                                <tr key={index} className="align-middle">
                                  <td className="tableTdText text-center tableImgMain ">
                                    <span>
                                      <img src={item.profile_image} alt="" />
                                    </span>
                                  </td>
                                  <td className="tableTdText">
                                    {item.first_name} {item.last_name}
                                  </td>
                                  <td className="tableTdText">
                                    {item.email ? item.email : "NA"}
                                  </td>
                                  <td className="tableTdText">
                                    {item.dial_code &&
                                    !item.dial_code.includes("+")
                                      ? `+${item.dial_code}`
                                      : `${item.dial_code}`}{" "}
                                    {item.phone_number}
                                  </td>
                                  <td className="tableTdText">
                                    {item.jobs_count}
                                  </td>
                                  <td className="tableTdText">
                                    {item.rating.average_rating}
                                  </td>
                                  <td
                                    className="tableTdText"
                                    style={{
                                      color: item.Color,
                                      cursor: "pointer",
                                    }}
                                  >
                                    {item.user_doc_status}
                                  </td>

                                  <td className="text-center">
                                    <div className="TableDropdown">
                                      <Dropdown>
                                        <Dropdown.Toggle id="dropdown-basic">
                                          <div className={Styles.dote}>
                                            <ul>
                                              <li></li>
                                              <li></li>
                                              <li></li>
                                            </ul>
                                          </div>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu>
                                          <Dropdown.Item href="#/action-1">
                                            Edit
                                          </Dropdown.Item>
                                          <Dropdown.Item href="#/action-2">
                                            Delete
                                          </Dropdown.Item>
                                          <Dropdown.Item
                                            onClick={() => {
                                              navigate(
                                                `/driver/driver-details/${item.id}`
                                              );
                                            }}
                                          >
                                            View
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

export default Driver;
