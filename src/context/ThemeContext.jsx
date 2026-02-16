import React, { createContext, useState } from 'react';

export const ThemeContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  savedVideos: [],
  addVideo: () => {},
  removeVideo: () => {},
  activeTab: 'Home',
  changeTab: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [savedVideos, setSavedVideos] = useState([]);
  const [activeTab, setActiveTab] = useState('Home');

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const addVideo = (video) => {
    const videoExists = savedVideos.find((v) => v.id === video.id);
    if (videoExists) {
      setSavedVideos(savedVideos.filter((v) => v.id !== video.id));
    } else {
      setSavedVideos([...savedVideos, video]);
    }
  };

  const removeVideo = (videoId) => {
    setSavedVideos(savedVideos.filter((v) => v.id !== videoId));
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <ThemeContext.Provider
      value={{
        isDarkTheme,
        toggleTheme,
        savedVideos,
        addVideo,
        removeVideo,
        activeTab,
        changeTab,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
