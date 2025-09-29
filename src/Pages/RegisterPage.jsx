import React from "react";
import LoginHeaderImage from "../assets/LoginHeaderImage.png";
import RegisterPageInput from "./RegisterPageInput";
const RegisterPage = () => {
  return (
    <div className="flex justify-center items-center mt-2">
      <div className="w-[350px] min-h-[578px] border-2 flex flex-col items-center pt-[40px]">
        {/* 상단 */}
        <div className="flex flex-col gap-2">
          <img src={LoginHeaderImage} alt="인스타그램 로고" />
          <p className="text-gray-500 text-[16px] font-system font-bold">
            친구들의 사진과 동영상을 보려면 가입하 <br /> 세요.
          </p>
          <button className="flex justify-center items-center bg-[#4a5df9] text-white w-[294px] h-[40px] px-[16px] py-[7px] rounded-lg">
            Facebook으로 로그인
          </button>
        </div>
        <div className="flex justify-center items-center my-5 px-[16px] w-full">
          <div className="flex-grow border-t-2 border-gray-100"></div>
          <p className="mx-4 font-inherit text-gray-500 text-sm font-bold">
            또는
          </p>
          <div className="flex-grow border-t-2 border-gray-100"></div>
        </div>

        {/* input */}
        <div>
          <RegisterPageInput />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
