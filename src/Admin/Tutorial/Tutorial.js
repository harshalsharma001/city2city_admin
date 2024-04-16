import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { Col, Row } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import Tab from "react-bootstrap/Tab";
import Footer from "../Footer/Footer";
import { useTranslation } from "react-i18next";
import Styles from "../Tutorial/Tutorial.module.css";

const Tutorial = () => {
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
          {/* {eventKeyValue && category ? ( */}
          <div className="adminPageInner_heading">
            <div className="categoryMinSection">
              <div className={Styles.couponHeading}>
                <h1>{t("TUTORIALS")}</h1>
              </div>
              <Tab.Container
                id="left-tabs-example"
                defaultActiveKey="Van"
                // defaultActiveKey={eventKeyValue}
              >
                <Row>
                 
                </Row>
              </Tab.Container>
            </div>
          </div>
          {/* ) : (
          ""
        )} */}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Tutorial;
