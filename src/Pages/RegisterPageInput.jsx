import React, { useState } from "react";
import ReigsterModal from "./Modal/ReigsterModal";

const RegisterPageInput = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const idChangeHandler = () => {};
  const handleRegister = async () => {
    if (!id || !password || !name || !userName) {
      alert("모든 필드를 입력해주세요.");
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password, name, userName }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsOpen(true);
      } else {
        alert(data.message || "회원가입 실패");
      }
    } catch (err) {
      alert("서버 오류 발생");
    }
  };

  return (
    <div className="p-[16px] flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <input
          className="pt-[14px] pb-[2px] border-2"
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="휴대폰 번호 또는 이메일 주소"
        />
        <input
          className="pt-[9px] pb-[7px] border-2"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder="비밀번호"
        />
        <input
          className="pt-[9px] pb-[7px] border-2"
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder="성명"
        />
        <input
          className="pt-[9px] pb-[7px] border-2"
          type="text"
          onChange={(e) => setUserName(e.target.value)}
          value={userName}
          placeholder="사용자 이름"
        />
      </div>
      <p className="text-sm text-center text-gray-400">
        저희 서비스를 이용하는 사람이 회원님의 연락처 정보를 Instagram에
        업로드했을 수도 있습니다.
        <button className="text-blue-500 font-bold text-sm inline-flex">
          <span>더 알아보</span>
          <span className="inline-block align-bottom">기</span>
        </button>
      </p>
      <p className="text-sm text-center">
        가입하면
        <button className="text-blue-500 font-semibold">
          약관, 개인정보처리방침
        </button>
        및 <button className="text-blue-500 font-semibold">쿠키 정책</button>에
        동의하게 됩니다.
      </p>
      <button
        onClick={handleRegister}
        className="bg-[#808dfd] w-[294px] h-[40px] text-white rounded-lg"
      >
        가입
      </button>
      {isOpen && <ReigsterModal setIsOpen={setIsOpen} />}
    </div>
  );
};

export default RegisterPageInput;
