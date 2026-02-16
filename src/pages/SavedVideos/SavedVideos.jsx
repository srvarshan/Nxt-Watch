import React, { useContext } from 'react';
import styled from 'styled-components';
import { ThemeContext } from '../../context/ThemeContext';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import VideoCard from '../../components/VideoCard/VideoCard';

const SavedContainer = styled.div`
  display: flex;
`;

const SavedContent = styled.div`
  background-color: ${(props) => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  height: 100vh;
  width: 100%;
  overflow-y: auto;

  @media screen and (min-width: 768px) {
    margin-left: 0px;
  }
`;

const SavedHeader = styled.div`
  display: flex;
  align-items: center;
  background-color: ${(props) => (props.isDark ? '#181818' : '#ebebeb')};
  margin-bottom: 15px;
`;

const HeaderIconContainer = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  margin-left: 10px;
  margin-right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => (props.isDark ? '#0f0f0f' : '#ebebeb')};

  @media screen and (min-width: 768px) {
    margin-left: 40px;
  }
`;

const HeaderTitle = styled.h1`
  font-size: 25px;
  color: ${(props) => props.color};

  @media screen and (min-width: 768px) {
    font-size: 35px;
  }
`;

const VideosList = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 20px;
  gap: 20px;
`;

const NoSavedVideosContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 80vh;
`;

const NoVideosImage = styled.img`
  width: 200px;

  @media screen and (min-width: 768px) {
    width: 450px;
  }
`;

const NoVideosHeading = styled.h1`
  font-size: 25px;
  color: ${(props) => props.textColor};
  text-align: center;
`;

const NoVideosNote = styled.p`
  font-size: 18px;
  color: ${(props) => props.textColor};
  text-align: center;
`;

const SavedVideos = () => {
  const { isDarkTheme, savedVideos } = useContext(ThemeContext);

  const textColor = isDarkTheme ? '#f1f5f9' : '#1e293b';
  const noteColor = isDarkTheme ? '#e2e8f0' : '#475569';

  return (
    <>
      <Navbar />
      <SavedContainer>
        <Sidebar />
        <SavedContent isDark={isDarkTheme}>
          <SavedHeader isDark={isDarkTheme}>
            <HeaderIconContainer isDark={isDarkTheme}>
              📌
            </HeaderIconContainer>
            <HeaderTitle color={textColor}>Saved Videos</HeaderTitle>
          </SavedHeader>

          {savedVideos.length > 0 ? (
            <VideosList>
              {savedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </VideosList>
          ) : (
            <NoSavedVideosContainer>
              <NoVideosImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                alt="no saved videos"
              />
              <NoVideosHeading textColor={textColor}>
                No saved videos found
              </NoVideosHeading>
              <NoVideosNote textColor={noteColor}>
                You can save your videos while watching them
              </NoVideosNote>
            </NoSavedVideosContainer>
          )}
        </SavedContent>
      </SavedContainer>
    </>
  );
};

export default SavedVideos;
