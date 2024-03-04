import React, { useState } from "react";
import Header from "../Header/Header";
import Styles from "../Dashboard/dashboard.module.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { statusCard } from "../../mockData";
import Table from "react-bootstrap/Table";
import { useTranslation } from "react-i18next";
import { dashboardTable } from "../../mockData";
import Pagination from "react-bootstrap/Pagination";
// import ReactPaginate from "react-paginate";
import Sidebar from "../Sidebar/Sidebar";
import { Dropdown } from "react-bootstrap";
import { useSelector } from "react-redux";
import Footer from "../Footer/Footer"


const Dashboard = () => {

  const { t } = useTranslation();

  const authToken = useSelector((state) => state.user.token);

  console.log(authToken)

 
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
            {/* ----status_card---- */}
            <div className={Styles.dashboardCard}>
              <Row>
                {statusCard.map((items, index) => {
                  return (
                    <Col lg={4} xl={4} md={6} sm={12} key={index}>
                      <div
                        className={Styles.dashboardCardInner}
                        style={{ backgroundColor: items.color }}
                      >
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="80"
                            height="80"
                            viewBox="0 0 80 80"
                            fill="none"
                          >
                            <path d={items.icon} fill="white" />
                          </svg>
                        </span>
                        <h1>{items.number}</h1>
                        <p>{items.title}</p>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </div>

            {/* table */}
            <div className="tableMainSection">
              <div className="tableMainInner">
                <h2>{t("CURRENT_JOB")}</h2>
                <div className="tableBootomScroll">
                  <div className="DashboardTableInner">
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
                            style={{ minWidth: "180px" }}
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
                            className="tableThBg text-center"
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
                            style={{ minWidth: "250px" }}
                          >
                            {t("CATEGORYTABLE")}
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
                                {item.Customer}
                              </td>
                              <td className={Styles.tableDr}>{item.Driver}</td>
                              <td
                                className={Styles.tableDate}
                                style={{ Color: "#000000" }}
                              >
                                {item?.Date}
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
                              <td className="text-center rightsidepadding">
                                <div className="TableDropdown">
                               
                                  <Dropdown>
                                    <Dropdown.Toggle
                                
                                      id="dropdown-basic"
                                    >
                                       <div className={Styles.dote}><ul>
                                <li></li>
                                <li></li>
                                <li></li>
                                </ul></div>
                                     
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu>
                                      <Dropdown.Item href="#/action-1">
                                        Edit
                                      </Dropdown.Item>
                                      <Dropdown.Item href="#/action-2">
                                       Delete
                                      </Dropdown.Item>
                                      <Dropdown.Item href="#/action-3">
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
      <Footer />
    </div>
  );
};

export default Dashboard;
