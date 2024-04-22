import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Styles from "../Jobs/jobs.module.css";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Validation } from "../../Validation/Validation";
import Loader from "../../Validation/LoadingSpinner";
import { AiOutlinePercentage } from "react-icons/ai";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdCancel, MdOutlineDateRange } from "react-icons/md";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import SwiftVanApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import { COUPON } from "../../Utils/Constant";
import moment from "moment";
import InputSearch from "../../Assests/Images/uil_search.png";
import { Icon } from "@mui/material";
import { IoStar } from "react-icons/io5";
import image from "../../Assests/Images/driver1.png"

const AssignDriverPopup = ({ assignDriverShow, AssignDriverHandleClose }) => {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      {isLoading ? <Loader /> : ""}

      <Modal
        show={assignDriverShow}
        onHide={AssignDriverHandleClose}
        className="mmm"
      >
        <div className="addVanPopupMain">
          <Modal.Header>
            <Modal.Title>{t("ASSIGN_DRIVER")} </Modal.Title>

            <MdCancel onClick={AssignDriverHandleClose} />
          </Modal.Header>

          <Modal.Body>
            <div className="SearchMainSec">
              <div className="topSearchMain">
                <img src={InputSearch} />
                <Form.Control
                  type="search"
                  placeholder={`${t("SEARCH_FOR_JOBS")}`}
                />
              </div>
            </div>

            <div className="main">
              <div className="spaceTopManage">
                <div className={Styles.topContainer}>
                  <div className={Styles.subContainer}>
                    <Row>
                      <Col lg={4} md={6} sm={6}  xs={12} className="mb-3">
                        <div className={Styles.topDriverCard}>
                          <div className={Styles.driverRating}>
                            <div className={Styles.driverBooked}>
                              <div className={Styles.driverReviewRating}>
                                {/* {driverInfo.jobs_booked} */}4,950
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {t("JOBS_BOOKED")}
                              </div>
                            </div>
                            <div className={Styles.driverReviewContainer}>
                              <div className={Styles.driverReviewRating}>
                                {/* <div>{driverInfo.rating.average_rating}</div> */}4.6
                               
                                  <IoStar 
                                  />
                                
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {/* {driverInfo.rating.rating_count}{" "} */}1,296{" "}
                                {t("REVIEWS")}
                              </div>
                            </div>
                          </div>
                          <div
                            className={Styles.driverCard}
                            // onClick={() => viewDriverDetails(driverInfo.id)}
                          >
                            <div>
                              <img
                                src={image}
                                className={Styles.driverImage}
                                alt="driver-image"
                              />
                            </div>
                            <div className={Styles.driverName}>
                            Jeremy Renner
                              {/* {driverInfo.first_name} {driverInfo.last_name} */}
                            </div>
                            <div className={Styles.driverTitle}>
                            Lorem Ipsum is simply Dummy Text.
                            </div>
                            <div className={Styles.driverPrice}>
                            $550.00
                              {/* {driverInfo.currency_symbol} {driverInfo.amount} */}
                            </div>
                            <div className={Styles.driverExtraHours}>
                              For the first{" "}
                              <strong>
                              2:00{" "}
                                {/* {fifth.estimatedJobTime.hour}:
                                  {Number(fifth.estimatedJobTime.min).toFixed()}{" "} */}
                                hours{" "}
                              </strong>
                              and then{" "}
                              <strong>
                              $250.00 {" "}
                                {/* {driverInfo.currency_symbol} */}
                                {/* {driverInfo.extra_per_hours_price} */}
                              </strong>
                              per hour
                            </div>
                          </div>
                          <div className={Styles.driverAccept}>
                            <button
                            // onClick={() =>
                            //   handelAcceptJob(
                            //     driverInfo.id,
                            //     driverInfo.amount
                            //   )
                            // }
                            >
                             Send Request
                            </button>
                          </div>
                        </div>
                      </Col>
                      <Col lg={4} md={6} sm={6} xs={12} className="mb-3">
                        <div className={Styles.topDriverCard}>
                          <div className={Styles.driverRating}>
                            <div className={Styles.driverBooked}>
                              <div className={Styles.driverReviewRating}>
                                {/* {driverInfo.jobs_booked} */}4,950
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {t("JOBS_BOOKED")}
                              </div>
                            </div>
                            <div className={Styles.driverReviewContainer}>
                              <div className={Styles.driverReviewRating}>
                                {/* <div>{driverInfo.rating.average_rating}</div> */}4.6
                            
                                  <IoStar 
                                  />
                               
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {/* {driverInfo.rating.rating_count}{" "} */}1,296{" "}
                                {t("REVIEWS")}
                              </div>
                            </div>
                          </div>
                          <div
                            className={Styles.driverCard}
                            // onClick={() => viewDriverDetails(driverInfo.id)}
                          >
                            <div>
                              <img
                                src={image}
                                className={Styles.driverImage}
                                alt="driver-image"
                              />
                            </div>
                            <div className={Styles.driverName}>
                            Jeremy Renner
                              {/* {driverInfo.first_name} {driverInfo.last_name} */}
                            </div>
                            <div className={Styles.driverTitle}>
                            Lorem Ipsum is simply Dummy Text.
                            </div>
                            <div className={Styles.driverPrice}>
                            $550.00
                              {/* {driverInfo.currency_symbol} {driverInfo.amount} */}
                            </div>
                            <div className={Styles.driverExtraHours}>
                              For the first{" "}
                              <strong>
                              2:00
                                {/* {fifth.estimatedJobTime.hour}:
                                  {Number(fifth.estimatedJobTime.min).toFixed()}{" "} */}
                                hours
                              </strong>{" "}
                              and then{" "}
                              <strong>
                              $250.00 
                                {/* {driverInfo.currency_symbol} */}
                                {/* {driverInfo.extra_per_hours_price} */}
                              </strong>{" "}
                              per hour
                            </div>
                          </div>
                          <div className={Styles.driverAccept}>
                            <button
                            // onClick={() =>
                            //   handelAcceptJob(
                            //     driverInfo.id,
                            //     driverInfo.amount
                            //   )
                            // }
                            >
                             Send Request
                            </button>
                          </div>
                        </div>
                      </Col>
                      <Col lg={4} md={6} sm={6} xs={12} className="mb-3">
                        <div className={Styles.topDriverCard}>
                          <div className={Styles.driverRating}>
                            <div className={Styles.driverBooked}>
                              <div className={Styles.driverReviewRating}>
                                {/* {driverInfo.jobs_booked} */}4,950
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {t("JOBS_BOOKED")}
                              </div>
                            </div>
                            <div className={Styles.driverReviewContainer}>
                              <div className={Styles.driverReviewRating}>
                                {/* <div>{driverInfo.rating.average_rating}</div> */}4.6
                             
                                  <IoStar 
                                  />
                           
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {/* {driverInfo.rating.rating_count}{" "} */}1,296{" "}
                                {t("REVIEWS")}
                              </div>
                            </div>
                          </div>
                          <div
                            className={Styles.driverCard}
                            // onClick={() => viewDriverDetails(driverInfo.id)}
                          >
                            <div>
                              <img
                                src={image}
                                className={Styles.driverImage}
                                alt="driver-image"
                              />
                            </div>
                            <div className={Styles.driverName}>
                            Jeremy Renner
                              {/* {driverInfo.first_name} {driverInfo.last_name} */}
                            </div>
                            <div className={Styles.driverTitle}>
                            Lorem Ipsum is simply Dummy Text.
                            </div>
                            <div className={Styles.driverPrice}>
                            $550.00
                              {/* {driverInfo.currency_symbol} {driverInfo.amount} */}
                            </div>
                            <div className={Styles.driverExtraHours}>
                              For the first{" "}
                              <strong>
                              2:00
                                {/* {fifth.estimatedJobTime.hour}:
                                  {Number(fifth.estimatedJobTime.min).toFixed()}{" "} */}
                                hours
                              </strong>{" "}
                              and then{" "}
                              <strong>
                              $250.00 
                                {/* {driverInfo.currency_symbol} */}
                                {/* {driverInfo.extra_per_hours_price} */}
                              </strong>{" "}
                              per hour
                            </div>
                          </div>
                          <div className={Styles.driverAccept}>
                            <button
                            // onClick={() =>
                            //   handelAcceptJob(
                            //     driverInfo.id,
                            //     driverInfo.amount
                            //   )
                            // }
                            >
                             Send Request
                            </button>
                          </div>
                        </div>
                      </Col>
                      <Col lg={4} md={6} sm={6} xs={12} className="mb-3">
                        <div className={Styles.topDriverCard}>
                          <div className={Styles.driverRating}>
                            <div className={Styles.driverBooked}>
                              <div className={Styles.driverReviewRating}>
                                {/* {driverInfo.jobs_booked} */}4,950
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {t("JOBS_BOOKED")}
                              </div>
                            </div>
                            <div className={Styles.driverReviewContainer}>
                              <div className={Styles.driverReviewRating}>
                                {/* <div>{driverInfo.rating.average_rating}</div> */}4.6
                             
                                  <IoStar 
                                  />
                            
                              </div>
                              <div className={Styles.driverReviewCount}>
                                {/* {driverInfo.rating.rating_count}{" "} */}1,296{" "}
                                {t("REVIEWS")}
                              </div>
                            </div>
                          </div>
                          <div
                            className={Styles.driverCard}
                            // onClick={() => viewDriverDetails(driverInfo.id)}
                          >
                            <div>
                              <img
                                src={image}
                                className={Styles.driverImage}
                                alt="driver-image"
                              />
                            </div>
                            <div className={Styles.driverName}>
                            Jeremy Renner
                              {/* {driverInfo.first_name} {driverInfo.last_name} */}
                            </div>
                            <div className={Styles.driverTitle}>
                            Lorem Ipsum is simply Dummy Text.
                            </div>
                            <div className={Styles.driverPrice}>
                            $550.00
                              {/* {driverInfo.currency_symbol} {driverInfo.amount} */}
                            </div>
                            <div className={Styles.driverExtraHours}>
                              For the first{" "}
                              <strong>
                              2:00{""}
                                {/* {fifth.estimatedJobTime.hour}:
                                  {Number(fifth.estimatedJobTime.min).toFixed()}{" "} */}
                                hours
                              </strong>{" "}
                              and then{" "}
                              <strong>
                              $250.00 
                                {/* {driverInfo.currency_symbol} */}
                                {/* {driverInfo.extra_per_hours_price} */}
                              </strong>{" "}
                              per hour
                            </div>
                          </div>
                          <div className={Styles.driverAccept}>
                            <button
                            // onClick={() =>
                            //   handelAcceptJob(
                            //     driverInfo.id,
                            //     driverInfo.amount
                            //   )
                            // }
                            >
                             Send Request
                            </button>
                          </div>
                        </div>
                      </Col>
               
                  
                    
                    </Row>
                
                  </div>
                
                </div>
              </div>
            </div>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
};

export default AssignDriverPopup;
