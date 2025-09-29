import React from "react";
import HomeLeft from "./HomeLeft";
import HomeMiddle from "./HomeMiddle";
import Homeright from "./Homeright";

const Home = () => {
  return (
    <div className="grid grid-cols-[250px_minmax(700px,1fr)_500px] h-screen gap-4">
      <HomeLeft className="border-r-2 border-gray-300" />
      <div className="ml-[350px] grid grid-cols-[1fr_500px] gap-[80px]">
        <HomeMiddle />
        <Homeright />
      </div>
    </div>
  );
};

export default Home;
