import React from "react";
import HomeLeft from "./HomeLeft";
import HomeMiddle from "./HomeMiddle";
import Homeright from "./Homeright";

const Home = () => {
  return (
    <div className="flex">
      {/* HomeLeft는 fixed이므로 그냥 렌더 */}
      <HomeLeft />

      {/* 가운데 + 오른쪽 영역 */}
      <div className="flex flex-1 ml-[318px] gap-4">
        {/* ml-[318px]는 HomeLeft width + padding 고려 */}
        <div className="flex-1 overflow-y-auto border-l border-gray-300">
          <HomeMiddle />
        </div>
        <div className="w-[500px]">
          <Homeright />
        </div>
      </div>
    </div>
  );
};

export default Home;
