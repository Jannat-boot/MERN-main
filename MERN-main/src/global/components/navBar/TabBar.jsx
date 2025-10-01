import React, { useState } from 'react';
import './NavBar.scss';
import { Tab } from './navBarStyle';

const TabBar = () => {
  const tempData = ["Wallpaper", "3D Renders", "Travel", "Nature"];
  const [isSelected, setIsSelected] = useState('Editorial');

  return (
    <div className='tabBarContainer'>
      <Tab 
        onClick={() => setIsSelected('Editorial')}
        isSelected={isSelected.toLowerCase() === "editorial"}
      >
        Editorial
      </Tab>
      <Tab
        onClick={() => setIsSelected('Following')}
        isSelected={isSelected.toLowerCase() === "following"}
      >
        Following
      </Tab>
      <hr />
      {tempData.map((item, index) => (
        <Tab
          key={index}
          onClick={() => setIsSelected(item)}
          isSelected={isSelected.toLowerCase() === item.toLowerCase()}
        >
          {item}  
        </Tab>
      ))}
    </div>
  );
};

export default TabBar;
