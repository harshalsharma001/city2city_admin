import React from "react";
import { useTranslation } from "react-i18next";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Styles from "../Review/Review.module.css";
import Table from "react-bootstrap/Table";
import { Dropdown } from "react-bootstrap";
import { SlOptions } from "react-icons/sl";
import { capitalizeFirstLetter } from "../../Utils/CapitalFirstLetter";
import { AiOutlinePercentage } from "react-icons/ai";
import { CouponCard } from "../../mockData";
import { Rating } from "@mui/material";

const Review = () => {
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
            {/*---search-section---*/}

            <div className={Styles.couponHeading}>
              <h1>{t("REVIEW_LIST")}</h1>
            </div>

            {/* table */}
            <div className="tableMainSection">
              <div className="tableMainInner">
                <div className="tableBootomScroll">
                  <div className="UserTableInner">
                    <Table striped responsive="lg">
                      <thead>
                        <tr className="align-middle">
                          <th className="tableThBg tablethleft leftsidepadding ">
                            {t("Title")}
                          </th>
                          <th className="tableThBg">{t("DESCRIPTION")}</th>
                          <th className="tableThBg">{t("RATING")}</th>
                          <th className="tableThBg tablethRight text-center ">
                            {t("ACTION")}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {CouponCard && CouponCard.length > 0 ? (
                          CouponCard.map((item, index) => {
                            return (
                              <tr key={index} className="align-middle">
                                <td
                                  className="tableTdText  leftsidepadding"
                                  style={{ minWidth: "250px" }}
                                >
                                  {item && item.Title ? (
                                    <>
                                      {capitalizeFirstLetter(
                                        item && item.Title
                                      )}
                                    </>
                                  ) : (
                                    "NA"
                                  )}
                                </td>
                                <td
                                  className="tableTdText "
                                  style={{ minWidth: "300px" }}
                                >
                                  {item && item.Description
                                    ? item.Description
                                    : "NA"}
                                </td>

                                <td
                                  className="tableTdText"
                                  style={{ minWidth: "150px" }}
                                >
                                   {/* {item && item.Rating
                                    ? item.Rating
                                    : "NA"} */}
                                    { <Rating />}
                                </td>

                                <td className="text-center">
                                  <div className="TableDropdown">
                                    <Dropdown>
                                      <Dropdown.Toggle id="dropdown-basic">
                                        <div className="optionList">
                                          <SlOptions />
                                        </div>
                                      </Dropdown.Toggle>

                                      <Dropdown.Menu className="dropDownOnlyOneList">
                                        <Dropdown.Item>
                                          {t("EDIT_DROPDOWN")}
                                        </Dropdown.Item>
                                        <Dropdown.Item>
                                          {t("DELETE_DROPDOWN")}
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
                {/* <div className="tablePaginationDash">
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
                      pageRangeDisplayed={1}
                      onPageChange={handlePageChange}
                    />
                  )}
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Review;
