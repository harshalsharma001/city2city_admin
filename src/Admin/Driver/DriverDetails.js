import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
// import styled from "@emotion/styled/types/base";
import Table from "react-bootstrap/Table";
import Styles from "../Driver/Driver.module.css";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";
import { DriverTable } from "../../mockData";
import InputSearch from "../../Assests/Images/uil_search.png";
import { dashboardTable } from "../../mockData";
import Pagination from "react-bootstrap/Pagination";
import { VehicleInfo } from "../../mockData";

import Nav from "react-bootstrap/Nav";

const DriverDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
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
            <div className="driverDetailsMainSection">
              {/* ---userDetail--BackBtn---- */}
              <div className="userDetailsBackBtn">
                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate("/driver");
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
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood
                          flood-opacity="0"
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
                <h1>{t("DRIVER_DETAILS")}</h1>
              </div>

              {/* ---userDetail--profile---- */}
              <div className="userDetailsProfile">
                <div className="userDetailsProfileInner">
                  <div className="userDetailsProfileImg"></div>
                  <h1>{t("USER_NAME")}</h1>
                  <p>{t("USER_EMAIL")}</p>
                  <h5>{t("USER_CONTACT")}</h5>
                </div>
              </div>

{/* ---driverDetaildCategory--- */}
              <div className="driverDetaildCategory">
                <Tabs
                  defaultActiveKey="profile"
                  id="fill-tab-example"
                  className="mb-3"
                  fill
                >
                  <Tab eventKey="hom" title=" Category ">
                    Category
                  </Tab>

                  <Tab eventKey="home" title="Furniture & other items">
                    Furniture & other items
                  </Tab>
                  <Tab eventKey="profile" title="Home removals">
                    Home removals
                  </Tab>
                  <Tab eventKey="longer-tab" title="Business to business">
                    Business to business
                  </Tab>
                </Tabs>
              </div>

              {/* -------userDetails---tabs */}

              <div className="userDetailsTabsMain">
                <Tabs
                  defaultActiveKey="profile"
                  id="justify-tab-example"
                  className="mb-3"
                  justify
                >
                  {/* ---tab-joblist--- */}
                  <Tab eventKey="home" title="Job List">
                    <div className="">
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
                                className={Styles.driverDetailsDate}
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
                            >
                              <option>{t("SELECT_STATUS")} </option>
                              <option value="1">One</option>
                              <option value="2">Two</option>
                              <option value="3">Three</option>
                            </Form.Select>
                          </Col>

                          <Col className="mb-3">
                            <Form.Label>{t("PAYMENT_STATUS")}</Form.Label>
                            <Form.Select
                              aria-label="Default select example"
                              className="inputDrop"
                            >
                              <option>{t("SELECT_PAYMENT_STATUS")}</option>
                              <option value="1">One</option>
                              <option value="2">Two</option>
                              <option value="3">Three</option>
                            </Form.Select>
                          </Col>

                          <Col className="mb-3">
                            <Form.Label>{t("CATEGORY")}</Form.Label>
                            <Form.Select
                              aria-label="Default select example"
                              className="inputDrop"
                            >
                              <option>{t("SELECT_CATEGORY")}</option>
                              <option value="1">One</option>
                              <option value="2">Two</option>
                              <option value="3">Three</option>
                            </Form.Select>
                          </Col>

                          <Col className="mb-3">
                            <div className="userDetailsBtn">
                              <button className="filterBtn">
                                {t("APPLY_FILTER")}
                              </button>
                              <button className="resetBtn">{t("RESET")}</button>
                            </div>
                          </Col>
                        </Row>
                      </div>

                      <div className="tableMainSection">
                        <div className="tableMainInner">
                          <div className="DashboardTableInner">
                            <Table
                              className="tabledashboard"
                              striped
                              responsive="md"
                            >
                              <thead>
                                <tr className="align-middle">
                                  <th className="tableThBg tablethleft dashboardTdSource">
                                    {t("SOURCE_LOCATION")}
                                  </th>
                                  <th className="tableThBg dashboardTdSource">
                                    {t("DESTINATION_LOCATION")}
                                  </th>
                                  <th className="tableThBg">{t("CUSTOMER")}</th>
                                  <th className="tableThBg">{t("DRIVER")}</th>
                                  <th className="tableThBg">{t("DATE")}</th>
                                  <th className="tableThBg">
                                    {t("PAYMENT_STATUS")}
                                  </th>
                                  <th className="tableThBg">{t("STOPS")}</th>
                                  <th className="tableThBg">{t("STATUS")}</th>
                                  <th className="tableThBg">
                                    {t("CATEGORYTABLE")}
                                  </th>
                                  <th className="tableThBg">{t("AMOUNT")}</th>
                                  <th className="tableThBg tablethRight">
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
                                      <td className="dashboardTdSource">
                                        {item.SourceLocation}
                                      </td>
                                      <td className="dashboardTdSource">
                                        {item.DestinationLocation}
                                      </td>
                                      <td className={Styles.tableDr}>
                                        {item.Customer}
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
                                      <td style={{ color: item.Color }}>
                                        {item.PaymentStatus}
                                      </td>
                                      <td className="tableTdStops text-center">
                                        {item.Stops}
                                      </td>
                                      <td
                                        style={{ color: item.StatusColor }}
                                        className={Styles.tableStatus}
                                      >
                                        {item.Status}
                                      </td>
                                      <td className={Styles.tableCategory}>
                                        {item.Category}
                                      </td>
                                      <td className={Styles.tableAmount}>
                                        {item.Amount}
                                      </td>
                                      <td className="text-center">
                                        {item.Action}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </Table>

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
                  </Tab>

                  {/* ---Vehicle Info--- */}
                  <Tab eventKey="profile" title="Vehicle Info">
                    {/* table */}
                    <div className="tableMainSection">
                      <div className="tableMainInner">
                        <div className="DriverTableInner">
                          <Table striped responsive="xl">
                            <thead>
                              <tr className="align-middle ">
                                <th
                                  className="tableThBg tablethleft"
                                  style={{
                                    width: "100px",
                                    padding: "0px 20px",
                                  }}
                                >
                                  {t("IMG")}
                                </th>
                                <th
                                  className="tableThBg"
                                  style={{
                                    width: "100px",
                                  }}
                                >
                                  Vehicle Name
                                </th>
                                <th
                                  className="tableThBg"
                                  style={{
                                    width: "800px",
                                  }}
                                >
                                  Description
                                </th>
                                <th className="tableThBg tablethRight text-center">
                                  {t("ACTION")}
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {VehicleInfo.map((item, index) => {
                                return (
                                  <tr
                                    key={index}
                                    className="align-middle vehicleInfoheight"
                                  >
                                    <td
                                      className="tableTdText"
                                      style={{
                                        width: "200px",
                                        padding: "0px 20px",
                                      }}
                                    >
                                      <img
                                        style={{
                                          width: "77px",
                                          height: "50px",
                                        }}
                                        src={item.Img}
                                        alt=""
                                      ></img>
                                    </td>
                                    <td
                                      className="tableTdText"
                                      style={{ width: "300px" }}
                                    >
                                      {item.Vehicle_Name}
                                    </td>
                                    <td className="tableTdText textDescription">
                                      {item.Description}
                                    </td>
                                    <td
                                      className="text-center "
                                      style={{
                                        width: "100px",
                                        padding: "0px 20px",
                                      }}
                                    >
                                      {item.Action}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </Table>
                        </div>
                      </div>
                    </div>
                  </Tab>

                  <Tab eventKey="Document" title="Document">
                    Tab content for Loooonger Tab
                  </Tab>

                  <Tab eventKey="Review" title="Review">
                    Tab content for Profile
                  </Tab>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDetails;
