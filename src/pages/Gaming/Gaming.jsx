import React, { useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import styled from 'styled-components';
import { ThreeDots } from 'react-loader-spinner';
import { ThemeContext } from '../../context/ThemeContext';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import VideoCard from '../../components/VideoCard/VideoCard';

const GamingContainer = styled.div`
  display: flex;
`;

const GamingContent = styled.div`
  background-color: ${(props) => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  height: 100vh;
  width: 100%;
  overflow-y: auto;

  @media screen and (min-width: 768px) {
    margin-left: 0px;
  }
`;

const GamingHeader = styled.div`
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
  flex-direction: row;
  flex-wrap: wrap;
  padding: 20px;
  gap: 20px;
`;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
`;

const NoVideosContainer = styled.div`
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

const Gaming = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchGamingVideos = async () => {
    setLoading(true);
    try {
      const token = Cookies.get('jwt_token');
      const response = await fetch('https://apis.ccbp.in/videos/gaming', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        const formattedVideos = data.videos.map((video) => ({
          id: video.id,
          title: video.title,
          thumbnailUrl: video.thumbnail_url,
          viewCount: video.view_count,
          publishedAt: video.published_at,
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        }));
        setVideos(formattedVideos);
      }
    } catch (error) {
      console.error('Error fetching gaming videos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGamingVideos();
  }, []);

  const bgColor = isDarkTheme ? '#0f0f0f' : '#f9f9f9';
  const textColor = isDarkTheme ? '#f9f9f9' : '#231f20';

  return (
    <>
      <Navbar />
      <GamingContainer>
        <Sidebar />
        <GamingContent isDark={isDarkTheme}>
          <GamingHeader isDark={isDarkTheme}>
            <HeaderIconContainer isDark={isDarkTheme}>
              🎮
            </HeaderIconContainer>
            <HeaderTitle color={textColor}>Gaming</HeaderTitle>
          </GamingHeader>

          {loading ? (
            <LoaderContainer>
              <ThreeDots
                visible={true}
                height="80"
                width="80"
                color="#0b69ff"
                ariaLabel="three-dots-loading"
              />
            </LoaderContainer>
          ) : videos.length > 0 ? (
            <VideosList>
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </VideosList>
          ) : (
            <NoVideosContainer>
              <NoVideosImage
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                alt="no videos"
              />
              <NoVideosHeading textColor={textColor}>
                No Gaming Videos Found
              </NoVideosHeading>
              <NoVideosNote textColor={textColor}>
                Check back later for new gaming content
              </NoVideosNote>
            </NoVideosContainer>
          )}
        </GamingContent>
      </GamingContainer>
    </>
  );
};

export default Gaming;
