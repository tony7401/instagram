import React, { useState } from "react";
import Rabbit from "../assets/Rabbit.png";
import YummyProfile from "../assets/YummyProfile.jpg";
import PostCard from "./PostCard";
import Story1 from "../assets/Story1.jpeg";
import Story2 from "../assets/Story2.jpeg";
import Story3 from "../assets/Story3.jpeg";
import Story4 from "../assets/Story4.jpeg";
import Story5 from "../assets/Story5.jpeg";

const HomeMiddle = () => {
  const stories = [
    { id: 1, img: Story1, userName: "탄지로" },
    { id: 2, img: Story2, userName: "네즈코" },
    { id: 3, img: Story3, userName: "무이치로" },
    { id: 4, img: Story4, userName: "렌코쿠" },
    { id: 5, img: Story5, userName: "아카자" },
  ];
  const [clickedStories, setClickedStories] = useState([]);
  const toggleStory = (id) => {
    setClickedStories((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col items-center gap-10 p-4 w-full">
      {/* 스토리 */}
      <div className="flex gap-6 mb-6">
        {stories.map((story) => {
          const isClicked = clickedStories.includes(story.id);
          return (
            <button
              className="flex flex-col items-center justify-center flex-shrink-0 cursor-pointer"
              key={story.id}
              onClick={() => toggleStory(story.id)}
            >
              <div>
                <div
                  key={story.id}
                  className={`rounded-full border-4 ${
                    isClicked ? "border-gray-300" : "border-pink-500"
                  }`}
                >
                  <img
                    src={story.img}
                    alt={story.userName}
                    className="w-20 h-20  rounded-full"
                  />
                </div>
                {story.userName}
              </div>
            </button>
          );
        })}
      </div>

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
