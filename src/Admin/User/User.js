import React, { useEffect, useRef, useState } from "react";
import Header from "../Header/Header";
import { useTranslation } from "react-i18next";
import Sidebar from "../Sidebar/Sidebar";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import InputSearch from "../../Assests/Images/uil_search.png";
import { UserTable } from "../../mockData";
import Pagination from "react-bootstrap/Pagination";
import { NavLink, useNavigate } from "react-router-dom";
import Styles from "../User/User.module.css";
import UserShowMessage from "./UserShowMessage";
import { Dropdown } from "react-bootstrap";
import Footer from "../Footer/Footer";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Toster from "../../Utils/Toster";
import ReactPaginate from "react-paginate";
import { IoIosArrowBack } from "react-icons/io";
import { PAGE } from "../../Utils/Constant";
import { MdRemoveRedEye } from "react-icons/md";

const User = () => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  const target = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userToken } = useSelector((state) => state.user);
  const [userList, setUserList] = useState("");

  const itemsPerPage = PAGE.PAGE_COUNT;

  const [totalRecords, setTotalRecords] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState(" ");

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  const hadleSearch = (e) => {
    setSearch(e.target.value);
  };

  // function for get user list api calling
  useEffect(() => {
    async function getUserList(pageNumber) {
      const details = await SwiftVanApi.getUserList(
        userToken,
        pageNumber,
        search
      );
      if (details && details.code === STATUS_CODES.SUCCESS) {
        setUserList(details && details.data && details.data.customerList);
        setTotalRecords(details && details.data && details.data.customerCount);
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
    getUserList(pageNumber);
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
            <div className="UserDetailsMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("USER")}</h1>
                  <div className="topSearchMain">
                    <img src={InputSearch} />
                    <Form.Control
                      placeholder={`${t("SEARCH_BY_NAME_EMAIL")}`}
                      aria-label="Username"
                      aria-describedby="basic-addon1"
                      onChange={(e) => hadleSearch(e)}
                    />
                  </div>
                </div>
              </div>

              {/* table */}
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
                            <th className="tableThBg">{t("CONTACT_NUMBER")}</th>
                            <th className="tableThBg">{t("JOBS")}</th>
                            <th className="tableThBg text-center">
                              {t("VIEW")}
                            </th>
                            <th className="tableThBg tablethRight text-center">
                              {t("ACTION")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {userList &&
                            userList.length > 0 &&
                            userList.map((item, index) => {
                              return (
                                <tr key={index} className="align-middle">
                                  <td className="tableTdText text-center tableImgMain ">
                                    <span>
                                      <img src={item.profile_image} alt="img" />
                                    </span>
                                  </td>
                                  <td
                                    className="tableTdText "
                                    style={{ minWidth: "180px" }}
                                  >
                                    {item.first_name} {item.last_name}
                                  </td>
                                  <td
                                    className="tableTdText"
                                    style={{ minWidth: "200px" }}
                                  >
                                    {item.email ? item.email : "NA"}
                                  </td>
                                  <td
                                    className="tableTdText"
                                    style={{ minWidth: "180px" }}
                                  >
                                    {item.dial_code &&
                                    !item.dial_code.includes("+")
                                      ? `+${item.dial_code}`
                                      : `${item.dial_code}`}{" "}
                                    {item.phone_number}
                                  </td>
                                  <td
                                    className="tableTdText"
                                    style={{ minWidth: "120px" }}
                                  >
                                    {item.jobs_count}
                                  </td>
                                  <td className="text-center">
                                    <MdRemoveRedEye
                                      onClick={() => {
                                        navigate(
                                          `/user/user-details/${item.id}`
                                        );
                                      }}
                                    />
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
                                          {/* <Dropdown.Item
                                            href="#/action-3"
                                            onClick={() => {
                                              navigate("/user/user-details");
                                            }}
                                          >
                                            View
                                          </Dropdown.Item> */}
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
      <UserShowMessage target={target} show={show} />
      <Footer />
    </div>
  );
};

export default User;
