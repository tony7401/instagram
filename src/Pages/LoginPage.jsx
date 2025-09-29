import React, { useEffect, useState } from "react";
import LoginImage from "../assets/LoginImage.png";
import LoginHeaderImage from "../assets/LoginHeaderImage.png";
import LoginPageElse from "./LoginPageElse";
import LoginPageGuide from "./LoginPageGuide";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [text, setText] = useState("");
  const [passWord, setPassword] = useState("");
  const [textFocused, setTextFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const isFormValid = text.trim().length > 0 && passWord.trim().length > 8;
  const navigate = useNavigate();
  const { login, isLoggedIn } = useAuth();

  useEffect(() => {
    console.log("로그인상테", isLoggedIn);
    if (isLoggedIn) {
      navigate("/home");
    } else {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const loginButtonHandler = (e) => {
    e.preventDefault();
    login();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1 pl-[290px] pr-[200px]">
        {/* 좌측 이미지 */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={LoginImage}
            alt="로그인 이미지"
            className="w-[570px] h-[492px] object-cover"
          />
        </div>

        {/* 우측 로그인 폼 */}
        <div className="flex-1 flex flex-col justify-center items-center relative">
          {/* 상단 로고 */}
          <img
            src={LoginHeaderImage}
            alt="로그인 로고"
            className="w-[175px] h-[51px] mb-8"
          />

          {/* 아이디 입력 */}
          <div className="w-[280.4px] relative mb-4">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setTextFocused(true)}
              onBlur={() => setTextFocused(false)}
              placeholder=" "
              className="peer w-full h-[45px] pt-4 px-2 border text-sm bg-gray-100 border-gray-300 rounded focus:outline-none"
            />
            <label
              className={`absolute left-2 top-1/2 text-gray-500 text-sm pointer-events-none 
                       transform -translate-y-1/2 transition-all
                                    ${
                                      text ? "top-3 text-xs text-gray-500" : ""
                                    } 
                       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm
                       peer-placeholder-shown:text-gray-500
                       peer-focus:top-3 peer-focus:text-xs peer-focus:text-gray-500`}
            >
              전화번호, 사용자 이름 또는 이메일
            </label>
          </div>

          {/* 비밀번호 입력 */}
          <div className="w-[280px] relative mb-4">
            <input
              type="password"
              value={passWord}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              placeholder=" "
              className="peer w-full h-[45px] pt-4 px-2 border text-sm bg-gray-100 border-gray-300 rounded focus:outline-none"
            />
            <label
              className={`absolute left-2 top-1/2 text-gray-500 text-sm pointer-events-none 
                       transform -translate-y-1/2 transition-all
                       ${text ? "top-3 text-xs text-gray-500" : ""}
                       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm
                       peer-placeholder-shown:text-gray-500
                       peer-focus:top-3 peer-focus:text-xs peer-focus:text-gray-500`}
            >
              비밀번호
            </label>
          </div>

          {/* 로그인 버튼 */}
          <button
            onClick={loginButtonHandler}
            disabled={!isFormValid}
            className={`w-[268px] h-9 bg-blue-500 text-white rounded mb-4${
              isFormValid
                ? "bg-blue-500 hover:bg-blue-600"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            로그인
          </button>

          {/* 페이스북 로그인 */}
          <LoginPageElse
            errorMessage={
              textFocused && text.trim().length === 0
                ? "아이디를 입력하세요"
                : "" || (passwordFocused && passWord.trim().length < 8)
                ? "비밀번호는 8글자 이상입니다"
                : ""
            }
          />
        </div>
      </div>
      <footer className="w-full py-4 text-center">
        <LoginPageGuide />
      </footer>
    </div>
  );
};

export default LoginPage;
