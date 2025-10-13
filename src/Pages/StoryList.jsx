import React, { useEffect, useState } from "react";
import Story1 from "../assets/Story1.jpeg";
import Story2 from "../assets/Story2.jpeg";
import Story3 from "../assets/Story3.jpeg";
import Story4 from "../assets/Story4.jpeg";
import Story5 from "../assets/Story5.jpeg";
import StoryModal from "./Modal/StoryModal";

const StoryList = () => {
  const stories = [
    { id: 1, img: Story1, userName: "탄지로" },
    { id: 2, img: Story2, userName: "네즈코" },
    { id: 3, img: Story3, userName: "무이치로" },
    { id: 4, img: Story4, userName: "렌코쿠" },
    { id: 5, img: Story5, userName: "아카자" },
  ];
  const [clickedStories, setClickedStories] = useState([]);
  const [showStory, setShowStory] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const handlePrev = () => {
    setSelectedIndex((i) => {
      const newIndex = i - 1 >= 0 ? i - 1 : i;
      markStoryAsClicked(newIndex);
      return newIndex;
    });
  };
  const handleNext = () => {
    setSelectedIndex((i) => {
      const newIndex = i + 1 < stories.length ? i + 1 : i;
      markStoryAsClicked(newIndex);
      return newIndex;
    });
  };

  const storyButtonHandler = (story, index) => {
    setShowStory(true);
    setSelectedIndex(index);
    setClickedStories((prev) =>
      prev.includes(story.id) ? prev : [...prev, story.id]
    );
  };

  const markStoryAsClicked = (index) => {
    const storyId = stories[index].id;
    setClickedStories((prev) =>
      prev.includes(storyId) ? prev : [...prev, storyId]
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const timer = setTimeout(() => {
      handleNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [selectedIndex]);

  return (
    <div>
      <div className="flex gap-6 mb-6">
        {stories.map((story, index) => {
          const isClicked = clickedStories.includes(story.id);
          return (
            <button
              className="flex flex-col items-center justify-center flex-shrink-0 cursor-pointer"
              key={story.id}
              onClick={() => storyButtonHandler(story, index)}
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
      {showStory && (
        <StoryModal
          onClose={() => setShowStory(false)}
          story={selectedIndex !== null ? stories[selectedIndex] : null}
          next={handleNext}
          prev={handlePrev}
        />
      )}
    </div>
  );
};

export default StoryList;
