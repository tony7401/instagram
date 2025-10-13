import React from "react";
import InstagramWhite from "../../assets/instagramWhite.png";
import { useNavigate } from "react-router-dom";
import story1 from "../../assets/story1.jpeg";
import Story2 from "../../assets/Story2.jpeg";
import Story3 from "../../assets/Story3.jpeg";
import Story4 from "../../assets/Story4.jpeg";
import Story5 from "../../assets/Story5.jpeg";

const Story1Modal = ({ onClose, story, prev, next }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <button onClick={onClose}>
        <img
          className="absolute top-4 left-4"
          src={InstagramWhite}
          alt="인스타그램 하얀 로고"
        />
      </button>
      <button
        className="absolute top-4 text-white right-8 text-2xl"
        onClick={onClose}
      >
        x
      </button>
      <div className="flex flex-row">
        <button className="text-white" onClick={prev}>
          이전
        </button>
        <div className="flex flex-col items-center justify-center p-10 text-white w-[450px] h-[600px]">
          <div className="text-white flex flex-row mr-auto">
            <img
              className="flex w-[30px] h-[30px] rounded-full "
              src={story.img}
            />
            {story.userName}
          </div>
          <img src={story.img} alt={story.userName} className="w-full h-full" />
        </div>
        <button className="text-white" onClick={next}>
          다음
        </button>
      </div>
    </div>
  );
};

export default Story1Modal;
