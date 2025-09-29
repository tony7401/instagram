// SearchBox.jsx
import React from "react";

const SearchBox = ({ onClose }) => {
  return (
    <div
      className="fixed top-[165px] left-[57px] right-0 bg-white z-50 p-4 animate-slide-from-left shadow-md"
      onClick={onClose} // 배경 클릭 시 닫기
    >
      <input
        type="text"
        placeholder="검색..."
        className="w-full p-3 border border-gray-300 rounded text-lg"
        onClick={(e) => e.stopPropagation()} // input 클릭 시 닫히지 않게
        autoFocus
      />
      <button onClick={onClose} className="mt-4 text-blue-500 font-semibold">
        닫기
      </button>
    </div>
  );
};

export default SearchBox;
