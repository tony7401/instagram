import React, { useState } from "react";

const EllipsisModal = ({ onClose }) => {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[450px] max-h-[90vh] bg-white rounded-[24px] relative"
      >
        {/* 모달 내부 고정 UI */}
        <div className="flex flex-col">
          <button className="w-full  px-8 py-4  text-red-500 font-bold border-b-2 border-gray-300">
            신고하기
          </button>
          <button className="w-full px-8 py-4  text-red-500 border-b-2 font-bold border-gray-300">
            팔로우 취소
          </button>
          <button className="w-full px-8 py-4 border-b-2  border-gray-300">
            즐겨찾기에 추가
          </button>
          <button className="w-full px-8 py-4  border-b-2 border-gray-300">
            게시물로 이동
          </button>
          <button className="w-full px-8 py-4  border-b-2 border-gray-300">
            퍼가기
          </button>
          <button className="w-full px-8 py-4  border-b-2 border-gray-300">
            이 계정 정보
          </button>
          <button onClick={onClose} className="w-full px-8 py-4">
            취소
          </button>
        </div>
      </div>
    </div>
  );
};

export default EllipsisModal;
