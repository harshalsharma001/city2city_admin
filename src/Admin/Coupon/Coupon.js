import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { useTranslation } from "react-i18next";
import Styles from "../Coupon/Coupon.module.css";

const Coupon = () => {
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
            <div className="jobsMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>{t("Coupon List")}</h1>
                  <div className={Styles.vanTabAddVanButtion}>
                    <button>{t("Add Coupon")}</button>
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

export default Coupon;
