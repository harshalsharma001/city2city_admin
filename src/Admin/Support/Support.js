import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import Table from "react-bootstrap/Table";
import { SupportTable } from "../../mockData";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Styles from "../Support/support.module.css";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";

const Support = () => {
  const { t } = useTranslation();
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
            <div className="BenquiryMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("SUPPORT")}</h1>
                </div>
              </div>

              {/* ---- */}
              <div className="userDetailsTabsMain">
                <Tabs
                  defaultActiveKey="Driver_Support"
                  id="justify-tab-example"
                  className="mb-3"
                  justify
                >
                  {/* ---Driver_Support--- */}
                  <Tab eventKey="Driver_Support" title="Driver Support">
                    <div className="tableMainSection">
                      <div className="tableMainInner">
                        <div className="tableBootomScroll">
                          <div className="SupporTableInner">
                            <div className="UserTableInner">
                              <Table striped responsive="lg">
                                <thead>
                                  <tr className="align-middle">
                                    <th className="tableThBg tablethleft text-center">
                                      {t("IMG")}
                                    </th>
                                    <th className="tableThBg">{t("NAME")}</th>
                                    <th className="tableThBg">{t("EMAIL")}</th>
                                    <th className="tableThBg">
                                      {t("CATEGORY")}
                                    </th>
                                    <th className="tableThBg">
                                      {t("BOOKING_TYPE")}
                                    </th>
                                    <th className="tableThBg">
                                      {t("STATUS_TYPE")}
                                    </th>
                                    <th className="tableThBg">
                                      {t("ISSUE_TYPE")}
                                    </th>

                                    <th className="tableThBg tablethRight text-center">
                                      {t("ACTION")}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {SupportTable.map((item, index) => {
                                    return (
                                      <tr key={index} className="align-middle">
                                        <td className="tableTdText text-center ">
                                          <img src={item.Img} alt="gdgdg"></img>
                                        </td>
                                        <td
                                          className="tableTdText "
                                          style={{ minWidth: "140px" }}
                                        >
                                          {item.Name}
                                        </td>
                                        <td
                                          className="tableTdText"
                                          style={{ minWidth: "150px" }}
                                        >
                                          {item.Email}
                                        </td>
                                        <td
                                          className="tableTdText"
                                          style={{ minWidth: "120px" }}
                                        >
                                          {item.Category}
                                        </td>
                                        <td
                                          className="tableTdText"
                                          style={{ minWidth: "165px" }}
                                        >
                                          {item.Booking_type}
                                        </td>
                                        <td
                                          className="tableTdText"
                                          style={{ minWidth: "145px" }}
                                        >
                                          {item.Status_type}
                                        </td>
                                        <td
                                          className="tableTdText"
                                          style={{ minWidth: "200px" }}
                                        >
                                          {item.Issue_type}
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

                                              <Dropdown.Menu className="dropDownOnlyOneList">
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
                        </div>
                      </div>
                    </div>
                  </Tab>

                  {/* ---Customer Support--- */}
                  <Tab eventKey="Customer_Support" title="Customer Support">
                    <div className="tableMainSection">
                      <div className="tableMainInner">
                        <div className="tableBootomScroll">
                          <div className="UserTableInner">
                            <Table striped responsive="lg">
                              <thead>
                                <tr className="align-middle">
                                  <th className="tableThBg tablethleft text-center">
                                    {t("IMG")}
                                  </th>
                                  <th className="tableThBg">{t("NAME")}</th>
                                  <th className="tableThBg">{t("EMAIL")}</th>
                                  <th className="tableThBg">{t("CATEGORY")}</th>
                                  <th className="tableThBg">
                                    {t("BOOKING_TYPE")}
                                  </th>
                                  <th className="tableThBg">
                                    {t("STATUS_TYPE")}
                                  </th>
                                  <th className="tableThBg">
                                    {t("ISSUE_TYPE")}
                                  </th>

                                  <th className="tableThBg tablethRight text-center">
                                    {t("ACTION")}
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {SupportTable.map((item, index) => {
                                  return (
                                    <tr key={index} className="align-middle">
                                      <td className="tableTdText text-center ">
                                        <img src={item.Img} alt="gdgdg"></img>
                                      </td>
                                      <td
                                        className="tableTdText "
                                        style={{ minWidth: "150px" }}
                                      >
                                        {item.Name}
                                      </td>
                                      <td
                                        className="tableTdText"
                                        style={{ minWidth: "200px" }}
                                      >
                                        {item.Email}
                                      </td>
                                      <td
                                        className="tableTdText"
                                        style={{ minWidth: "150px" }}
                                      >
                                        {item.Category}
                                      </td>
                                      <td
                                        className="tableTdText"
                                        style={{ minWidth: "200px" }}
                                      >
                                        {item.Booking_type}
                                      </td>
                                      <td
                                        className="tableTdText"
                                        style={{ minWidth: "200px" }}
                                      >
                                        {item.Status_type}
                                      </td>
                                      <td
                                        className="tableTdText"
                                        style={{ minWidth: "200px" }}
                                      >
                                        {item.Issue_type}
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

                                            <Dropdown.Menu className="dropDownOnlyOneList">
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
                      </div>
                    </div>
                  </Tab>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Support;
