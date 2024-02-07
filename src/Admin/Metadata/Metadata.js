import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";


const Metadata = () => {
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
         
        </div>
      </div>
    </div>
  </div>
  );
};

export default Metadata;
