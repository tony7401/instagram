import React, { useState } from "react";
import Rabbit from "../assets/Rabbit.png";
import YummyProfile from "../assets/YummyProfile.jpg";
import PostCard from "./PostCard";
import StoryList from "./StoryList";

const HomeMiddle = () => {
  return (
    <div className="flex flex-col items-center gap-10 p-4 w-full">
      {/* 스토리 */}
      <StoryList />
      {/* 게시글 */}
      <PostCard
        profileImg={YummyProfile}
        userName="yummnmm2"
        time="4시간"
        postImg={Rabbit}
      />
    </div>
  );
};

export default HomeMiddle;
