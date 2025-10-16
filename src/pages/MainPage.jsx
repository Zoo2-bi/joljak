import React from "react";
import { Link } from "react-router-dom";
import "./MainPage.css";

const MainPage = () => {
  return (
    <div className="main-container">
      <div className="main-header">
        <div className="logo">
          <img src="/images/logo.svg" alt="EAT WISE" />
          <h1>EAT WISE</h1>
        </div>
      </div>

      <div className="main-body">
        <h2>내 손 안에 가장 작은 냉장고</h2>
      </div>

      <footer className="main-footer">
        <Link to="/login" className="start-btn">
          시작하기
        </Link>
        <p className="brand">EAT WISE</p>
      </footer>
    </div>
  );
};

export default MainPage;
