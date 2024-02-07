import React from "react";
import Header from "../Header/Header";
import Styles from "../User/User.module.css";
import { useTranslation } from "react-i18next";
import Sidebar from "../Sidebar/Sidebar";
import { dashboardTable } from "../../mockData";
import Pagination from "react-bootstrap/Pagination";
import Table from "react-bootstrap/Table";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import InputSearch from "../../Assests/Images/uil_search.png";

const User = () => {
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
            <div className="topSearchSection">
              <div className="topSearchSectionInner">
                <h1>User</h1>
                <div className="topSearchMain">
                  <img src={InputSearch} />
                  <Form.Control
                    placeholder="Search by name, email..."
                    aria-label="Username"
                    aria-describedby="basic-addon1"
                  />
                </div>
              </div>
            </div>

            {/* table */}
            <div className="tableMainSection">
              <div className="tableMainInner"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
