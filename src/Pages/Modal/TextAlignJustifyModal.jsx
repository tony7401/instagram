import React, { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const TextAlignJustifyModal = () => {
  const { logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("로그인상태", isLoggedIn);
  }, [isLoggedIn, navigate]);

  const logoutButtonHandler = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="items-center justify-center">
      <div className=" w-[226px] h-[388px] bg-white p-6 rounded-lg flex flex-col gap-4">
        <button>설정</button>
        <button>내 활동</button>
        <button>저장됨</button>
        <button>모드 전환</button>
        <button>문제 신고</button>
        <button>계정 전환</button>
        <button onClick={logoutButtonHandler}>로그아웃</button>
      </div>
    </div>
  );
};

export default TextAlignJustifyModal;
