import React, { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { Col, Row } from "react-bootstrap";
import { VehicleInfo,FloorInfo } from "../../mockData";
import Nav from "react-bootstrap/Nav";
import { useTranslation } from "react-i18next";
import Tab from "react-bootstrap/Tab";
import Table from "react-bootstrap/Table";
import Styles from "../Metadata/metadata.module.css";
import VanPopup from "./VanPopup";
import HelperPopup from "./HelperPopup";
import FloorPopup from "./FloorPopup";
import PropertyPopup from "./PropertyPopup";
import EnquiryPopup from "./EnquiryPopup";
import ColorPopup from "./ColorPopup";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";

const Metadata = () => {
  const { t } = useTranslation();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [helpershow, setShowHelper] = useState(false);
  const helperClosePopup = () => setShowHelper(false);
  const helperShowPopup = () => setShowHelper(true);

  const [floorshow, setShowFloor] = useState(false);
  const floorClosePopup = () => setShowFloor(false);
  const floorShowPopup = () => setShowFloor(true);

  const [propertyshow, setShowProperty] = useState(false);
  const propertyClosePopup = () => setShowProperty(false);
  const propertyShowPopup = () => setShowProperty(true);

  const [enquiryshow, setShowEnquiry] = useState(false);
  const enquiryClosePopup = () => setShowEnquiry(false);
  const enquiryShowPopup = () => setShowEnquiry(true);

  const [colorshow, setShowColor] = useState(false);
  const colorClosePopup = () => setShowColor(false);
  const colorShowPopup = () => setShowColor(true);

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
            <div className="metadataMinSection">
              <Tab.Container id="left-tabs-example" defaultActiveKey="Van">
                <Row>
                  <Col lg={3} md={6} sm={12}>
                    <div className="metadataTapLeft">
                      <Nav variant="pills" className="flex-column">
                        <div className="metaDataTitle">
                          <h1>{t("METADATA")}</h1>
                        </div>
                        <Nav.Item>
                          <Nav.Link eventKey="Van">{t("VAN")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="Helper">{t("HELPER")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="Floor">{t("FLOOR")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="Property">
                            {t("PROPERTY")}
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="Colors">{t("COLORS")}</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="B2B Enquiry">
                            {t("B2B_ENQUIRY")}
                          </Nav.Link>
                        </Nav.Item>
                      </Nav>
                    </div>
                  </Col>
                  <Col lg={9} md={6} sm={12}>
                    <Tab.Content
                      style={{ flexWrap: "wrap", overflow: "hidden" , }}
                    >
                      {/* ---van--- */}
                      <Tab.Pane eventKey="Van">
                        {/* table */}
                        <div className="tableMainSection">
                          <div className="tableMainInner">
                            <div className="tableBootomScroll">
                              <div className={Styles.MetaDatVanTableInner}>
                                <Table
                                  striped
                                  responsive="lg"
                                  style={{ marginBottom: "70px" }}
                                >
                                  <thead>
                                    <tr className="align-middle ">
                                      <th
                                        className="tableThBg tablethleft"
                                        style={{
                                          minWidth: "150px",
                                          padding: "0px 20px",
                                        }}
                                      >
                                        {t("IMG")}
                                      </th>
                                      <th
                                        className="tableThBg"
                                        style={{ minWidth: "150px" }}
                                      >
                                        {t("VEHICLE_NAME")}
                                      </th>
                                      <th
                                        className="tableThBg"
                                        style={{ minWidth: "300px" }}
                                      >
                                        {t("DESCRIPTION")}
                                      </th>
                                      <th
                                        className="tableThBg"
                                        style={{ minWidth: "150px" }}
                                      >
                                        {t("MINIMUM_TIME")}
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
                                            className={Styles.Minimum_time}
                                            style={{ width: "300px" }}
                                          >
                                            {item.Vehicle_Name}
                                          </td>
                                          <td className="tableTdText textDescription">
                                            {item.Description}
                                          </td>

                                          <td className={Styles.Minimum_time}>
                                            {item.Minimum_time}
                                          </td>
                                          <td
                                            className="text-center "
                                            style={{
                                              width: "100px",
                                              padding: "0px 20px",
                                            }}
                                          >
                                            {/* {item.Action} */}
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
                            <div className={Styles.vanTabAddVanButtion}>
                              <button
                                onClick={() => {
                                  handleShow();
                                }}
                              >
                                <span>
                                  <svg
                                    width="12"
                                    height="12"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                      fill="white"
                                    />
                                    <path
                                      d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                      fill="white"
                                    />
                                  </svg>
                                </span>
                                {t("ADD_VAN")}
                              </button>
                            </div>
                          </div>
                        </div>
                      </Tab.Pane>

                      {/* ---Helper--- */}
                      <Tab.Pane eventKey="Helper">
                        <div className={Styles.helperMainSection}>
                          <div className={Styles.helperTop}>
                            <h1>{t("FLOOR")}</h1>
                          </div>
                          <div className={Styles.helperMainTable}>
                            <div className={Styles.helperTableRowt}>
                              <h2>Driving Helper</h2>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Driving + 1</h2>
                            </div>
                            <div className={Styles.helperTableRowt}>
                              <h2>Driving + 2</h2>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Driving + 2</h2>
                            </div>
                          </div>

                          <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                helperShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_HELPER")}
                            </button>
                          </div>
                        </div>
                      </Tab.Pane>

                      {/* ---floor-- */}
                      <Tab.Pane eventKey="Floor">
                        {/* table */}
                        <div className="FloorSection" >
                        <div className="tableMainSection">
                          <div className="tableMainInner">
                              <div className="FloorSectionInner">
                            <div className="tableBootomScroll">
                              <div className={Styles.MetaDatVanTableInner}>
                                <Table
                                  striped
                                  responsive="lg"
                                  style={{ marginBottom: "70px" }}
                                >
                                  <thead>
                                    <tr className="align-middle ">
                                      <th
                                        className="leftsidepadding floorTableTitle"
                                        style={{ minWidth: "300px" }}
                                      >
                                      {t("FLOOR")}
                                      </th>
                                      <th
                                        className="floorTableTitle"
                                        style={{ minWidth: "300px" }}
                                      >
                                        {t("MINIMUM_TIME")}
                                      </th>
                                      <th
                                        className="floorTableTitle"
                                        style={{ minWidth: "50px" }}
                                      >
                               
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {FloorInfo.map((item, index) => {
                                      return (
                                        <tr
                                          key={index}
                                          className="align-middle "
                                        >
                                          <td
                                          style={{paddingLeft:"15px"}}
                                            className={Styles.floorTable}
                                          >
                                              {item.floor}
                                          </td>
                                          <td
                                            className={Styles.floorTable}
                                          >
                                            {item.Minimum_time}
                                          </td>
                                          <td
                                            className={Styles.floorTable}
                                          >
                                            <button>{t("REMOVE")}</button>
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </Table>
                              </div>
                              </div>
                            </div>
                            <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                floorShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_FlOOR")}
                            </button>
                          </div>
                          </div>
                        </div>
                        </div>
                        {/* <div className={Styles.helperMainSection}>
                          <div className={Styles.helperTop}>
                            <h1>{t("FLOOR")}</h1>
                          </div>
                          <div className={Styles.helperMainTable}>
                            <div className={Styles.helperTableRowt}>
                              <h2>Basement</h2>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Ground floor</h2>
                            </div>
                            <div className={Styles.helperTableRowt}>
                              <h2>1st floor</h2>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>2nd floor</h2>
                            </div>
                            <div className={Styles.helperTableRowt}>
                              <h2>3rd floor</h2>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Above 3rd floor</h2>
                            </div>
                          </div>

                          <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                floorShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_FlOOR")}
                            </button>
                          </div>
                        </div> */}
                      </Tab.Pane>

                      {/* ----Property----- */}
                      <Tab.Pane eventKey="Property">
                        <div className={Styles.helperMainSection}>
                          <div className={Styles.helperTop}>
                            <h1>{t("PROPERTY_TYPE")}</h1>
                          </div>
                          <div className={Styles.helperMainTable}>
                            <div className={Styles.helperTableRowt}>
                              <h2>Room</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Storage</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div className={Styles.helperTableRowt}>
                              <h2>House</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Flat</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                          </div>

                          <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                propertyShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_PROPERTY")}
                            </button>
                          </div>
                        </div>
                      </Tab.Pane>

                      {/* ----Colors----- */}
                      <Tab.Pane eventKey="Colors">
                        <div className={Styles.helperMainSection}>
                          <div className={Styles.helperTop}>
                            <h1>{t("COLORS")}</h1>
                          </div>
                          <div className={Styles.helperMainTable}>
                            <div className={Styles.helperTableRowt}>
                              <h2>Black</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Red</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div className={Styles.helperTableRowt}>
                              <h2>Gray</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>White</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                          </div>

                          <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                colorShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_COLOR")}
                            </button>
                          </div>
                        </div>
                      </Tab.Pane>

                      {/* ----B2B Enquiry----- */}
                      <Tab.Pane eventKey="B2B Enquiry">
                        <div className={Styles.helperMainSection}>
                          <div className={Styles.helperTop}>
                            <h1>{t("B2B_ENQUIRY_CATEGORY")}</h1>
                          </div>
                          <div className={Styles.helperMainTable}>
                            <div
                              style={{ backgroundColor: "" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Prescription & medicinal Delivery Service</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "#F3F3F3" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>White Glooves Service</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Value - Added services</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                            <div
                              style={{ backgroundColor: "" }}
                              className={Styles.helperTableRowt}
                            >
                              <h2>Freight Forwarding</h2>
                              <button>{t("REMOVE")}</button>
                            </div>
                          </div>

                          <div className={Styles.vanTabAddVanButtion}>
                            <button
                              onClick={() => {
                                enquiryShowPopup();
                              }}
                            >
                              <span>
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M1 7C0.734784 7 0.48043 6.89464 0.292893 6.70711C0.105357 6.51957 0 6.26522 0 6C0 5.73478 0.105357 5.48043 0.292893 5.29289C0.48043 5.10536 0.734784 5 1 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6C12 6.26522 11.8946 6.51957 11.7071 6.70711C11.5196 6.89464 11.2652 7 11 7H1Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M5 1C5 0.734784 5.10536 0.48043 5.29289 0.292893C5.48043 0.105357 5.73478 0 6 0C6.26522 0 6.51957 0.105357 6.70711 0.292893C6.89464 0.48043 7 0.734784 7 1V11C7 11.2652 6.89464 11.5196 6.70711 11.7071C6.51957 11.8946 6.26522 12 6 12C5.73478 12 5.48043 11.8946 5.29289 11.7071C5.10536 11.5196 5 11.2652 5 11V1Z"
                                    fill="white"
                                  />
                                </svg>
                              </span>
                              {t("ADD_CATEGORY")}
                            </button>
                          </div>
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>

              <VanPopup show={show} handleClose={handleClose} />
              <HelperPopup
                helpershow={helpershow}
                helperClosePopup={helperClosePopup}
              />
              <FloorPopup
                floorshow={floorshow}
                floorClosePopup={floorClosePopup}
              />
              <PropertyPopup
                propertyshow={propertyshow}
                propertyClosePopup={propertyClosePopup}
              />
              <EnquiryPopup
                enquiryshow={enquiryshow}
                enquiryClosePopup={enquiryClosePopup}
              />
              <ColorPopup
                colorshow={colorshow}
                colorClosePopup={colorClosePopup}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Metadata;
