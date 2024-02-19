import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import { Col, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Styles from "../Livechat/Livechat.module.css";
import {Livechatcard} from "../../mockData"
import usertable from "../../Assests/Images/Livechat1.png"

const Livechat = () => {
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
            <div className="liveChatMainSection">
              {/*---search-section---*/}
              <div className="topSearchSection">
                <div className="topSearchSectionInner">
                  <h1>Live Chat</h1>
                </div>
              </div>

              <Row>
                <Col lg={4}>
                  <div className={Styles.livechatLeft}>
                    {Livechatcard.map((item,index)=>{
                      return(

                    <div className={Styles.livechatCard}>
                      <div className={Styles.livechatCardLeft}>
                        <span>
                           <img src={item.Img}  />
                        </span>
                         <div className={Styles.livechatLeftText}>
                              <h5>{item.Name}</h5>
                              <p>{item.Desc}</p>
                         </div>
                      </div>
                      <div className={Styles.livechatCardRight}>
                        <p>{item.time}</p>
                        <span>{item.Message}</span>
                      </div>
                    </div>
                       )
                      })}
                  </div>
                </Col>
                <Col lg={8}>
                  <div className={Styles.livechatRight}>d</div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Livechat;
