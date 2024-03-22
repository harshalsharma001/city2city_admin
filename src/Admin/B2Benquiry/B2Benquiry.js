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

const Benquiry = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userToken } = useSelector((state) => state.user);

  const [totalRecords, setTotalRecords] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState(" ");
  const [bToBList, setBTOBList] = useState("");
  const itemsPerPage = PAGE.PAGE_COUNT;

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  // function for get B2B Enquiry list api calling
  useEffect(() => {
    async function getBtoBListEnquiry(pageNumber) {
      const details = await SwiftVanApi.getB2BEnquiry(
        userToken,
        pageNumber,
        search
      );
      if (details && details.code === STATUS_CODES.SUCCESS) {
        setBTOBList(details && details.data && details.data.b2bEnquiryList);
        setTotalRecords(
          details && details.data && details.data.b2bEnquiryCount
        );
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
    getBtoBListEnquiry(pageNumber);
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
            <div className="BenquiryMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("B2B_ENQUIRY")}</h1>
                </div>
              </div>

              {/* table */}
              <div className="tableMainSection">
                <div className="tableMainInner">
                  <div className="tableBootomScroll">
                    <div className="UserTableInner">
                      <Table striped responsive="xl">
                        <thead>
                          <tr className="align-middle">
                            <th className="tableThBg tablethleft text-center leftsidepadding">
                              {t("IMG")}
                            </th>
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
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "30px" }}
                            >
                              {t("SMALL_BOX")}
                            </th>
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "30px" }}
                            >
                              {t("MEDIUM_BOX")}
                            </th>
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "30px" }}
                            >
                              {t("LARGE_BOX")}
                            </th>
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "30px" }}
                            >
                              {t("WEIGHT")}
                            </th>
                            <th
                              className="tableThBg text-center"
                              style={{ minWidth: "30px" }}
                            >
                              {t("MILES")}
                            </th>

                            <th
                              className="tableThBg"
                              style={{ minWidth: "140px" }}
                            >
                              {t("CATEGORYTABLE")}
                            </th>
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
                          {bToBList &&
                            bToBList.length > 0 &&
                            bToBList.map((item, index) => {
                              return (
                                <tr key={index} className="align-middle">
                                  <td className="tableTdText text-center leftsidepadding ">
                                    {/* <img src={item.Img}   /> */}
                                    <img src={img} />
                                  </td>
                                  <td className="tableTdText ">
                                    {item.full_name}
                                  </td>
                                  <td className="tableTdText">{item.email}</td>

                                  <td className="tableTdText text-center">
                                    {item.SMALL_BOX ? item.SMALL_BOX : "NA"}
                                  </td>
                                  <td className="tableTdText text-center">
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
                                  </td>
                                  <td className="tableTdText">
                                    {item.category}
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
                                          <Dropdown.Item href="#/action-1">
                                            {t("EDIT_DROPDOWN")}
                                          </Dropdown.Item>
                                          <Dropdown.Item href="#/action-2">
                                            {t("DELETE_DROPDOWN")}
                                          </Dropdown.Item>
                                          <Dropdown.Item href="#/action-3">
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

export default Benquiry;
