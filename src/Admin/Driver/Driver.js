import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import InputSearch from "../../Assests/Images/uil_search.png";
import { useTranslation } from "react-i18next";
import Form from "react-bootstrap/Form";
import { Col, Row } from "react-bootstrap";
import Pagination from "react-bootstrap/Pagination";
import { DriverTable } from "../../mockData";
import Table from "react-bootstrap/Table";
import { useNavigate } from "react-router-dom";
import Styles from "../Driver/Driver.module.css";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";

const Driver = () => {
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
                    >
                      <option>{t("SELECT")}</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </Col>

                  <Col className={Styles.colRemoveResponsive}></Col>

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
                        {DriverTable.map((item, index) => {
                          return (
                            <tr key={index} className="align-middle">
                              <td className="tableTdText text-center tableImgMain ">
                              <span>
                                    
                                <img src={item.Img} alt=""/>

                                  </span>
                              </td>
                              <td className="tableTdText">{item.Name}</td>
                              <td className="tableTdText">{item.Email}</td>
                              <td className="tableTdText">
                                {item.Contact_Number}
                              </td>
                              <td className="tableTdText">{item.Jobs}</td>
                              <td className="tableTdText">{item.Rating}</td>
                              <td
                                className="tableTdText"
                                style={{ color: item.Color, cursor:"pointer" }}
                               
                              >
                                {item.Document_Verification}
                              </td>

                              <td className="text-center">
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
                                   <Dropdown.Item href="#/view"  onClick={() => {
                                  navigate("/driver/driver-details");
                                }}>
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
      </div>
      <Footer />
    </div>
  );
};

export default Driver;
