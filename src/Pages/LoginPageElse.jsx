import React from "react";
import LoginFacebook from "../assets/LoginFacebook.png";
import { useNavigate } from "react-router-dom";
{
  /* 페이스북 로그인 버튼 */
}
const LoginPageElse = ({ errorMessage }) => {
  const navigate = useNavigate();

  const registerButtonHandler = () => {
    navigate("/register");
  };

  return (
    <div className="flex flex-col justify-center">
      <div className="flex items-center">
        <div className="flex-1 border-t border-black-500"></div>
        <span className="mx-4">또는</span>
        <div className="flex-1 border-t border-black-500"></div>
      </div>
      <button className="w-[270px] h-[40px] p-0 border-0 bg-transparent">
        <img
          src={LoginFacebook}
          alt="페이스북으로 로그인"
          className="w-full h-full object-contain"
        />
      </button>
      {/* 오류 메세지 */}
      {errorMessage && (
        <p className="text-red-500 text-center text-sm my-2">{errorMessage}</p>
      )}
      <button className="mt-2 underline-solid-button">
        비밀번호를 잊으셨나요?
      </button>
      <div className="flex flex-row mt-[60px] justify-center">
        <p>계정이 없으신가요?</p>
        <button
          onClick={registerButtonHandler}
          className="text-blue-500 font-semibold"
        >
          가입하기
        </button>
      </div>
    </div>
  );
};

export default LoginPageElse;
