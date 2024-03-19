import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import { Col, Row } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import Tab from "react-bootstrap/Tab";
import Styles from "../Category/category.module.css";
import AddSubCategoryPopup from "./AddSubCategoryPopup";
import AddItemPopup from "./AddItemPopup";
import { useTranslation } from "react-i18next";
import Footer from "../Footer/Footer";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import Toster from "../../Utils/Toster";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SwiftVanApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { MdCancel } from "react-icons/md";
import CategoryDeletePopup from "./categoryDeletePopup";
import "../../Assests/style/common.css";

const Category = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [addItemshow, setAddItemshow] = useState(false);
  const addItemhandleClose = () => setAddItemshow(false);
  const addItemhandleShow = () => setAddItemshow(true);
  const [category, setCategory] = useState("");
  const { userToken } = useSelector((state) => state.user);
  const [eventKeyValue, setEventKeyValue] = useState(
    category && category.length > 0 ? category[0].id : null
  );
  const [subCategory, setSubCategory] = useState("");
  const [categoryItems, setCategoryItems] = useState("");
  const [id, setId] = useState("");
  const [name, setName] = useState();
  const [level, setLevel] = useState();
  const [categoryModal, setCategoryModal] = useState(false);
  const [deleteCategoryId, setDeleteCategoryId] = useState("");
  const [subEventKeyValue, setSubEventKeyValue] = useState(
    subCategory && subCategory.length > 0 ? subCategory[0].id : null
  );

  useEffect(() => {
    setEventKeyValue(category && category.length > 0 ? category[0].id : null);
  }, [category]);

  useEffect(() => {
    setSubEventKeyValue(
      subCategory && subCategory.length > 0 ? subCategory[0].id : null
    );
  }, [subCategory]);

  // function for get category list api calling
  async function getCategoryList(category = 1, id = "", level = "") {
    const details = await SwiftVanApi.getCategoryList(userToken, id, level);
    if (details && details.code === STATUS_CODES.SUCCESS) {
      if (category == 1) {
        setCategory(details && details.data);
        if (details.data.length > 0) {
          getCategoryList(2, details.data[0].id, "");
        }
      } else if (category == 2) {
        setSubCategory(details && details.data);
        if (details.data.length > 0) {
          getCategoryList(3, details.data[0].id, "");
          setName(details.data[0].name);
        }
      } else {
        setCategoryItems(details && details.data);
      }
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

  // function for get category list api calling
  useEffect(() => {
    getCategoryList();
  }, []);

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
            {eventKeyValue && category ? (
              <div className="adminPageInner_heading">
                <div className="categoryMinSection">
                  <Tab.Container
                    id="left-tabs-example"
                    defaultActiveKey={eventKeyValue}
                  >
                    <Row>
                      <Col lg={12} md={12} sm={12}>
                        <div className="categoryTapLeft">
                          <div className="metadataTapLeft">
                            <Nav
                              variant="pills"
                              className="flex-column"
                              onSelect={(value) => {
                                setEventKeyValue(value);
                                setCategoryItems("");
                                setName("");
                              }}
                            >
                              <div className="metaDataTitle">
                                <h1>{t("CATEGORY")}</h1>
                              </div>
                              <Row>
                                {category &&
                                  category.length > 0 &&
                                  category.map((item, index) => {
                                    return (
                                      <Col
                                        xl={4}
                                        lg={6}
                                        md={12}
                                        sm={12}
                                        key={index}
                                      >
                                        <Nav.Item
                                          key={index}
                                          onClick={() => {
                                            getCategoryList(2, item.id, "");
                                          }}
                                        >
                                          <Nav.Link eventKey={item.id}>
                                            <img src={item.icon} />
                                            <p>{item.name}</p>
                                          </Nav.Link>
                                        </Nav.Item>
                                      </Col>
                                    );
                                  })}
                              </Row>
                            </Nav>
                          </div>
                        </div>
                      </Col>
                      <Col lg={12} md={12} sm={12}>
                        <Tab.Content
                          style={{ flexWrap: "wrap", overflow: "hidden" }}
                        >
                          <Tab.Pane
                            eventKey={eventKeyValue ? eventKeyValue : ""}
                          >
                            <div className={Styles.furnitureMainSection}>
                              <div className={Styles.furnitureMainTop}>
                                <h1>{t("SUB_CATEGORIES")}</h1>
                                <button
                                  onClick={() => {
                                    handleShow();
                                  }}
                                >
                                  {t("ADD_MORE")}
                                </button>
                              </div>

                              <div
                                className={`${Styles.itemScroll} ${Styles.itemScrollSpace}`}
                              >
                                <Row>
                                  {subEventKeyValue &&
                                    subCategory &&
                                    subCategory.length > 0 &&
                                    subCategory.map((item1, index) => {
                                      return (
                                        <Col
                                          xl={3}
                                          lg={4}
                                          md={6}
                                          sm={6}
                                          key={index}
                                        >
                                          <div
                                            className={`${
                                              Styles.furnitureDiv
                                            } ${
                                              item1.id === subEventKeyValue
                                                ? "activeCls"
                                                : ""
                                            }`}
                                            onClick={() => {
                                              getCategoryList(3, item1.id, "");
                                              setId(item1.id);
                                              setName(item1.name);
                                              setSubEventKeyValue(item1.id);
                                            }}
                                          >
                                            <img src={item1.icon} />
                                            <p>
                                              {subEventKeyValue && item1.name}
                                            </p>
                                            <h5>
                                              <MdCancel
                                                className="svgCls"
                                                onClick={() => {
                                                  setCategoryModal(true);
                                                  setDeleteCategoryId(item1.id);
                                                  setLevel(2);
                                                }}
                                              />
                                              {/* <div className="TableDropdown">
                                            <Dropdown>
                                              <Dropdown.Toggle id="dropdown-basic">
                                                <MdCancel className="svgCls" />
                                              </Dropdown.Toggle>

                                              <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">
                                                  Edit
                                                </Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">
                                                  Delete
                                                </Dropdown.Item>
                                              </Dropdown.Menu>
                                            </Dropdown>
                                          </div> */}
                                            </h5>
                                          </div>
                                        </Col>
                                      );
                                    })}
                                </Row>
                              </div>
                            </div>

                            <div className={Styles.furnitureMainBottom}>
                              <div className={Styles.furnitureMainTop}>
                                <h1>{name}</h1>
                                <button
                                  onClick={() => {
                                    addItemhandleShow();
                                  }}
                                >
                                  {t("ADD_MORE")}
                                </button>
                              </div>
                              <div className={Styles.itemScroll}>
                                <Row>
                                  {subEventKeyValue &&
                                    categoryItems &&
                                    categoryItems.length > 0 &&
                                    categoryItems.map((item1, index) => {
                                      return (
                                        <Col
                                          lg={3}
                                          md={4}
                                          sm={4}
                                          xs={12}
                                          key={index}
                                        >
                                          <div
                                            className={Styles.furnitureBottom}
                                          >
                                            <div>
                                              <p>{item1.name}</p>
                                              <p>
                                                {item1.time} {t("MINS")}
                                              </p>
                                            </div>
                                            <span>
                                              {" "}
                                              <svg
                                                width="21"
                                                height="21"
                                                viewBox="0 0 21 21"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                onClick={() => {
                                                  setCategoryModal(true);
                                                  setDeleteCategoryId(item1.id);
                                                  setLevel(3);
                                                }}
                                              >
                                                <path
                                                  d="M6.74967 15.709L10.4997 11.959L14.2497 15.709L15.708 14.2507L11.958 10.5007L15.708 6.75065L14.2497 5.29232L10.4997 9.04232L6.74967 5.29232L5.29134 6.75065L9.04134 10.5007L5.29134 14.2507L6.74967 15.709ZM10.4997 20.9173C9.0587 20.9173 7.70454 20.6437 6.43718 20.0965C5.16981 19.5493 4.06738 18.8073 3.12988 17.8704C2.19238 16.9329 1.45037 15.8305 0.903841 14.5632C0.357314 13.2958 0.0837023 11.9416 0.0830078 10.5007C0.0830078 9.05968 0.356619 7.70551 0.903841 6.43815C1.45106 5.17079 2.19308 4.06836 3.12988 3.13086C4.06738 2.19336 5.16981 1.45135 6.43718 0.904818C7.70454 0.35829 9.0587 0.0846788 10.4997 0.0839844C11.9406 0.0839844 13.2948 0.357596 14.5622 0.904818C15.8295 1.45204 16.932 2.19405 17.8695 3.13086C18.807 4.06836 19.5493 5.17079 20.0965 6.43815C20.6438 7.70551 20.917 9.05968 20.9163 10.5007C20.9163 11.9416 20.6427 13.2958 20.0955 14.5632C19.5483 15.8305 18.8063 16.9329 17.8695 17.8704C16.932 18.8079 15.8295 19.5503 14.5622 20.0975C13.2948 20.6447 11.9406 20.918 10.4997 20.9173Z"
                                                  fill="#EC3B1E"
                                                />
                                              </svg>
                                            </span>
                                          </div>
                                        </Col>
                                      );
                                    })}
                                </Row>
                              </div>
                            </div>
                          </Tab.Pane>
                        </Tab.Content>
                      </Col>
                    </Row>
                  </Tab.Container>
                  <AddSubCategoryPopup
                    show={show}
                    handleClose={handleClose}
                    eventKeyValue={eventKeyValue}
                    getCategoryList={getCategoryList}
                  />
                  <AddItemPopup
                    addItemshow={addItemshow}
                    addItemhandleClose={addItemhandleClose}
                    id={id}
                    getCategoryList={getCategoryList}
                  />
                  <CategoryDeletePopup
                    categoryModal={categoryModal}
                    setCategoryModal={setCategoryModal}
                    deleteCategoryId={deleteCategoryId}
                    getCategoryList={getCategoryList}
                    level={level}
                    subCategory={subCategory}
                    setSubCategory={setSubCategory}
                    categoryItems={categoryItems}
                    setCategoryItems={setCategoryItems}
                    setName={setName}
                    setSubEventKeyValue={setSubEventKeyValue}
                  />
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Category;
