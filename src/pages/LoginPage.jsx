import React, { useState } from "react";
import "./LoginPage.css";

const LoginPage = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!id || !password) {
      alert("아이디와 비밀번호를 모두 입력해주세요.");
      return;
    }
    alert(`로그인 시도: ${id}`);
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <img src="/images/logo.svg" alt="EAT WISE" />
        <h1>EAT WISE</h1>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <h2>로그인</h2>
        <p>계정에 로그인하여 시작하세요</p>

        <div className="input-group">
          <label>아이디</label>
          <div className="input-wrapper">
            <i className="fa fa-user"></i>
            <input
              type="text"
              placeholder="아이디를 입력하세요"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label>비밀번호</label>
          <div className="input-wrapper">
            <i className="fa fa-lock"></i>
            <input
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="login-btn">
          로그인
        </button>
      </form>

      <footer className="login-footer">
        <p>EAT WISE</p>
      </footer>
    </div>
  );
};

export default LoginPage;
