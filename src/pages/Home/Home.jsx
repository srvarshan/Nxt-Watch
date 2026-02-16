import React, { useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import styled from 'styled-components';
import { ThreeDots } from 'react-loader-spinner';
import { ThemeContext } from '../../context/ThemeContext';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import VideoCard from '../../components/VideoCard/VideoCard';

const HomeContainer = styled.div`
  background-color: ${(props) => (props.isDark ? '#181818' : '#f9f9f9')};
  display: flex;
`;

const HomeContent = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: auto;
  background-color: ${(props) => (props.isDark ? '#181818' : '#f9f9f9')};
`;

const BannerContainer = styled.div`
  padding: 15px 30px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  margin-bottom: 15px;
  justify-content: space-between;
  display: ${(props) => (props.hidden ? 'none' : 'flex')};
  align-items: flex-start;

  @media (max-width: 767px) {
    width: 100%;
    min-height: 200px;
  }
`;

const BannerContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const BannerLogo = styled.img`
  width: 140px;
  margin-bottom: 15px;
`;

const BannerText = styled.p`
  color: #383838;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 15px;
`;

const GetItNowBtn = styled.button`
  background: transparent;
  border: 2px solid #383838;
  color: #383838;
  cursor: pointer;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: bold;
  border-radius: 4px;
  transition: all 0.3s ease;
  white-space: nowrap;
  min-width: fit-content;

  &:hover {
    background-color: #383838;
    color: #ffffff;
  }
`;

const CloseBtn = styled.button`
  background: transparent;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #383838;
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
`;

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 15px;
  margin-bottom: 15px;
  margin-left: 15px;
  gap: 10px;
`;

const SearchInput = styled.input`
  background-color: transparent;
  width: 250px;
  height: 35px;
  border: 1px solid #7e858e;
  outline: none;
  font-size: 17px;
  padding: 10px 15px;
  color: #7e858e;

  &::placeholder {
    color: #7e858e;
  }

  @media (min-width: 576px) {
    width: 350px;
  }
`;

const SearchButton = styled.button`
  background: ${(props) => props.bgColor};
  border: 1px solid #7e858e;
  width: 70px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline: none;
  font-size: 18px;
`;

const VideosList = styled.ul`
  list-style-type: none;
  padding-left: 15px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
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
  margin-top: 30px;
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

const Home = () => {
  const { isDarkTheme } = useContext(ThemeContext);
  const [videos, setVideos] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const token = Cookies.get('jwt_token');
      const response = await fetch(
        `https://apis.ccbp.in/videos/all?search=${searchInput}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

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
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleSearch = () => {
    fetchVideos();
  };

  const bgColor = isDarkTheme ? '#e2e8f0' : '#f9f9f9';
  const textColor = isDarkTheme ? '#f9f9f9' : '#1e293b';

  return (
    <>
      <Navbar />
      <HomeContainer isDark={isDarkTheme}>
        <Sidebar />
        <HomeContent isDark={isDarkTheme}>
          <BannerContainer hidden={!showBanner}>
            <BannerContent>
              <BannerLogo
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                alt="logo"
              />
              <BannerText>
                Buy Nxt Watch Premium prepaid plans with
                <br />
                UPI
              </BannerText>
              <GetItNowBtn onClick={() => alert('Premium feature coming soon!')}>
                GET IT NOW
              </GetItNowBtn>
            </BannerContent>
            <CloseBtn onClick={() => setShowBanner(false)}>✕</CloseBtn>
          </BannerContainer>

          <SearchContainer>
            <SearchInput
              type="search"
              placeholder="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <SearchButton
              onClick={handleSearch}
              bgColor={bgColor}
              type="button"
            >
              🔍
            </SearchButton>
          </SearchContainer>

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
                No Search results found
              </NoVideosHeading>
              <NoVideosNote textColor={textColor}>
                Try different key words or remove search filter
              </NoVideosNote>
            </NoVideosContainer>
          )}
        </HomeContent>
      </HomeContainer>
    </>
  );
};

export default Home;
