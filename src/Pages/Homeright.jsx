import React from "react";
import YummyProfile from "../assets/YummyProfile.jpg";

const Homeright = () => {
  return (
    <div className="pl-0 pr-[150px] pt-10">
      {/* 유저 전화 칸 */}
      <div className="flex flex-row  gap-2">
        <img
          className="w-[44px] h-[44px] rounded-full"
          src={YummyProfile}
          alt="유미 프로필"
        />
        <div className="flex flex-row justify-between w-full">
          <div className="flex flex-col ">
            <p className="font-semibold">yummnmm2</p>
            <p>최유미</p>
          </div>
          <button className="text-blue-500 font-bold">전환</button>
        </div>
        {/* 추천 모두보기 칸 */}
      </div>
      <div className="flex flex-row justify-between mt-5">
        <div className="text-gray-500 font-semibold">회원님을 위한 추천</div>
        <button className="font-semibold text-[14px]">모두 보기</button>
      </div>
      {/* 회원님을 위한 추천 */}
      <div className="flex flex-col gap-4 mt-5">
        <div className="flex flex-row justify-between">
          <div className="flex flex-row gap-2 items-center">
            <img
              className="w-[44px] h-[44px] rounded-full"
              src={YummyProfile}
              alt="유미 프로필"
            />
            <div>
              <p className="text-sm font-semibold">유미1</p>
              <p className="text-sm">회원님을 위한 추천</p>
            </div>
          </div>
          <button className="text-blue-500 font-bold">팔로우</button>
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex flex-row gap-2 items-center">
            <img
              className="w-[44px] h-[44px] rounded-full"
              src={YummyProfile}
              alt="유미 프로필"
            />
            <div>
              <p className="text-sm font-semibold">유미2</p>
              <p className="text-sm">회원님을 위한 추천</p>
            </div>
          </div>
          <button className="text-blue-500 font-bold">팔로우</button>
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex flex-row gap-2 items-center">
            <img
              className="w-[44px] h-[44px] rounded-full"
              src={YummyProfile}
              alt="유미 프로필"
            />
            <div>
              <p className="text-sm font-semibold">유미3</p>
              <p className="text-sm">회원님을 위한 추천</p>
            </div>
          </div>
          <button className="text-blue-500 font-bold">팔로우</button>
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex flex-row gap-2 items-center">
            <img
              className="w-[44px] h-[44px] rounded-full"
              src={YummyProfile}
              alt="유미 프로필"
            />
            <div>
              <p className="text-sm font-semibold">유미4</p>
              <p className="text-sm">회원님을 위한 추천</p>
            </div>
          </div>
          <button className="text-blue-500 font-bold">팔로우</button>
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex flex-row gap-2 items-center">
            <img
              className="w-[44px] h-[44px] rounded-full"
              src={YummyProfile}
              alt="유미 프로필"
            />
            <div>
              <p className="text-sm font-semibold">유미5</p>
              <p className="text-sm">회원님을 위한 추천</p>
            </div>
          </div>
          <button className="text-blue-500 font-bold">팔로우</button>
        </div>
      </div>
      <footer className="mt-[45px] text-sm text-gray-400">
        <p>
          소개 도움말 홍보 센터 API 채용 정보 개인정보처리방침 약관 위치 언어
          Meta Verified
        </p>
        <p className=" mt-5 text-sm text-gray-400">
          © 2025 Instagram from Meta
        </p>
      </footer>
    </div>
  );
};

export default Homeright;
