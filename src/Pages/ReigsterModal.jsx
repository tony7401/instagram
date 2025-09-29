import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ReigsterModal = ({ setIsOpen }) => {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg flex flex-col gap-4">
        <p>회원가입 성공!</p>
        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 border rounded"
            onClick={() => setIsOpen(false)}
          >
            확인
          </button>
          <button
            className="px-4 py-2 border rounded"
            onClick={() => navigate("/")}
          >
            로그인 하러 가기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReigsterModal;
