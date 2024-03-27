import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import { useTranslation } from "react-i18next";
import Table from "react-bootstrap/Table";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useNavigate } from "react-router-dom";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { SlOptions } from "react-icons/sl";
import { PAGE } from "../../Utils/Constant";
import ReactPaginate from "react-paginate";
import img from "../../Assests/Images/liveChatImg1.png";
import B2BenquiryDeletePopup from "./B2BenquiryDeletePopup";
import Styles from "./B2Bqnquiry.module.css";
import styled from "@emotion/styled";

const Benquiry = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userToken } = useSelector((state) => state.user);
  const [search, setSearch] = useState("");
  const [totalRecords, setTotalRecords] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [bToBList, setBTOBList] = useState("");
  const itemsPerPage = PAGE.PAGE_COUNT;

  const [b2bEnquiryDelete, setShowB2bEnquiryDetete] = useState(false);
  const b2bEnquiryDeteteClosePopup = () => setShowB2bEnquiryDetete(false);
  const b2bEnquiryDeleteShowPopup = () => setShowB2bEnquiryDetete(true);
  const [id, setId] = useState("");

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  // function for get B2B Enquiry list api calling
  async function getBtoBListEnquiry() {
    const details = await SwiftVanApi.getB2BEnquiry(
      userToken,
      pageNumber,
      search
    );
    if (details && details.code === STATUS_CODES.SUCCESS) {
      setBTOBList(details && details.data && details.data.b2bEnquiryList);
      setTotalRecords(details && details.data && details.data.b2bEnquiryCount);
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
    getBtoBListEnquiry();
  }, [pageNumber, search]);

  return (
    <>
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
                <div className={Styles.b2bEnquiryTopTitle}>
                  <h5>{t("B2B_ENQUIRY")}</h5>
                  {/* <div className={Styles.vanTabAddVanButtion}>
                    <button>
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
                  </div> */}
                </div>

                {/* table */}
                <div className="tableMainSection">
                  <div className="tableMainInner">
                    <div className="tableBootomScroll">
                      <div className="UserTableInner">
                        <Table striped responsive="xl">
                          <thead>
                            <tr className="align-middle">
                              {/* <th className="tableThBg tablethleft text-center leftsidepadding">
                                {t("IMG")}
                              </th> */}
                              <th
                                className="tableThBg"
                                style={{ minWidth: "150px" }}
                              >
                                {t("CUSTOMER_NAME")}
                              </th>
                              <th
                                className="tableThBg"
                                style={{ minWidth: "30px" }}
                              >
                                {t("EMAIL")}
                              </th>

                              <th className="tableThBg">
                                {t("CONTACT_NUMBER")}
                              </th>

                              {/* <th
                                className="tableThBg text-center"
                                style={{ minWidth: "30px" }}
                              >
                                {t("SMALL_BOX")}
                              </th> */}
                              {/* <th
                                className="tableThBg text-center"
                                style={{ minWidth: "30px" }}
                              >
                                {t("MEDIUM_BOX")}
                              </th> */}
                              {/* <th
                                className="tableThBg text-center"
                                style={{ minWidth: "30px" }}
                              >
                                {t("LARGE_BOX")}
                              </th> */}
                              {/* <th
                                className="tableThBg text-center"
                                style={{ minWidth: "30px" }}
                              >
                                {t("WEIGHT")}
                              </th> */}
                              {/* <th
                                className="tableThBg text-center"
                                style={{ minWidth: "30px" }}
                              >
                                {t("MILES")}
                              </th> */}

                              <th
                                className="tableThBg"
                                style={{ minWidth: "210px" }}
                              >
                                {t("DESCRIPTION")}
                              </th>
                              <th className="tableThBg tablethRight text-center rightsidepadding">
                                {t("ACTION")}
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {bToBList && bToBList.length > 0 ? (
                              bToBList.map((item, index) => {
                                return (
                                  <tr key={index} className="align-middle">
                                    {/* <td className="tableTdText text-center leftsidepadding ">
                                      <img src={img} />
                                    </td> */}
                                    <td className="tableTdText textUpperLatter">
                                      {item.full_name}
                                    </td>
                                    <td className="tableTdText">
                                      {item.email ? item.email : "NA"}
                                    </td>
                                    {/* <td className="tableTdText text-center">
                                      {item.SMALL_BOX ? item.SMALL_BOX : "NA"}
                                    </td> */}
                                    {/* <td className="tableTdText text-center">
                                      {item.MEDIUM_BOX ? item.MEDIUM_BOX : "NA"}
                                    </td>
                                    <td className="tableTdText text-center">
                                      {item.LARGE_BOX ? item.LARGE_BOX : "NA"}
                                    </td>
                                    <td className="tableTdText text-center">
                                      {item.WEIGHT ? item.WEIGHT : "NA"}
                                    </td>
                                    <td className="tableTdText text-center">
                                      {item.MILES ? item.MILES : "NA"}
                                    </td> */}
                                    <td className="tableTdText">
                                      {item.phone_number ? (
                                        <>
                                          {item.dial_code &&
                                          !item.dial_code.includes("+")
                                            ? `+${item.dial_code}`
                                            : `${item.dial_code}`}{" "}
                                          {item.phone_number}
                                        </>
                                      ) : (
                                        "NA"
                                      )}
                                    </td>

                                    <td className="tableTdText">
                                      {item.description}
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
                                            <Dropdown.Item>
                                              {t("EDIT_DROPDOWN")}
                                            </Dropdown.Item>
                                            <Dropdown.Item
                                              onClick={() => {
                                                b2bEnquiryDeleteShowPopup();
                                                setId(item.id);
                                              }}
                                            >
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
                              <div className="dataRecord">No Record Found</div>
                            )}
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

      <B2BenquiryDeletePopup
        b2bEnquiryDeteteClosePopup={b2bEnquiryDeteteClosePopup}
        b2bEnquiryDelete={b2bEnquiryDelete}
        getBtoBListEnquiry={getBtoBListEnquiry}
        id={id}
      />
    </>
  );
};

export default Benquiry;
