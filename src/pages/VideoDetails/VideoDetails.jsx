import React, { useContext, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Cookies from 'js-cookie';
import styled from 'styled-components';
import { ThreeDots } from 'react-loader-spinner';
import { ThemeContext } from '../../context/ThemeContext';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';

const VideoDetailsContainer = styled.div`
  display: flex;
`;

const VideoDetailsContent = styled.div`
  background-color: ${(props) => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
  width: 100%;
  overflow-y: auto;
  padding: 20px;
`;

const VideoPlayer = styled.div`
  width: 100%;
  margin-bottom: 20px;
  background-color: ${(props) => (props.isDark ? '#000000' : '#000000')};
  border-radius: 8px;
  overflow: hidden;

  iframe {
    display: block;
    width: 100%;
  }
`;

const VideoTitle = styled.h1`
  font-size: 25px;
  color: ${(props) => (props.isDark ? '#f9f9f9' : '#231f20')};
  margin-top: 20px;
`;

const VideoStatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`;

const VideoStatus = styled.p`
  font-size: 12px;
  color: ${(props) => (props.isDark ? '#94a3b8' : '#64748b')};
`;

const SocialButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20px;
`;

const SocialButton = styled.button`
  border: none;
  background: none;
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 8px;
  color: ${(props) => props.isActive ? '#2563eb' : props.color};
  font-size: 16px;

  &:hover {
    opacity: 0.8;
  }
`;

const HrLine = styled.hr`
  border: 1px solid #909090;
  margin: 20px 0;
`;

const ChannelContainer = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 20px;
`;

const ChannelImage = styled.img`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  margin-right: 20px;
`;

const ChannelInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ChannelName = styled.p`
  font-size: 15px;
  color: ${(props) => (props.isDark ? '#f9f9f9' : '#231f20')};
  margin: 0;
`;

const ChannelSubscribers = styled.p`
  font-size: 12px;
  color: ${(props) => (props.isDark ? '#94a3b8' : '#64748b')};
  margin: 5px 0;
`;

const ChannelDescription = styled.p`
  font-size: 15px;
  color: ${(props) => (props.isDark ? '#f9f9f9' : '#231f20')};
  margin: 10px 0 0 0;
`;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
`;

const VideoDetails = () => {
  const { isDarkTheme, addVideo, savedVideos } = useContext(ThemeContext);
  const { id } = useParams();
  const [videoDetails, setVideoDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const fetchVideoDetails = async () => {
    setLoading(true);
    try {
      const token = Cookies.get('jwt_token');
      const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        const video = data.video_details;
        setVideoDetails({
          id: video.id,
          title: video.title,
          videoUrl: video.video_url,
          thumbnailUrl: video.thumbnail_url,
          viewCount: video.view_count,
          publishedAt: video.published_at,
          description: video.description,
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
          subscriberCount: video.channel.subscriber_count,
        });
      }
    } catch (error) {
      console.error('Error fetching video details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideoDetails();
  }, [id]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setIsDisliked(false);
  };

  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    setIsLiked(false);
  };

  const handleSave = () => {
    if (videoDetails) {
      addVideo(videoDetails);
    }
  };

  const isSaved = savedVideos.some((v) => v.id === videoDetails?.id);

  if (loading) {
    return (
      <>
        <Navbar />
        <VideoDetailsContainer>
          <Sidebar />
          <LoaderContainer>
            <ThreeDots
              visible={true}
              height="80"
              width="80"
              color="#2563eb"
              ariaLabel="three-dots-loading"
            />
          </LoaderContainer>
        </VideoDetailsContainer>
      </>
    );
  }

  if (!videoDetails) {
    return <div>Video not found</div>;
  }

  return (
    <>
      <Navbar />
      <VideoDetailsContainer>
        <Sidebar />
        <VideoDetailsContent isDark={isDarkTheme}>
          <VideoPlayer isDark={isDarkTheme}>
            {videoDetails.videoUrl ? (
              <iframe
                width="100%"
                height="500"
                src={videoDetails.videoUrl}
                title={videoDetails.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '500px',
                  backgroundColor: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                Video URL not available
              </div>
            )}
          </VideoPlayer>

          <VideoTitle isDark={isDarkTheme}>{videoDetails.title}</VideoTitle>

          <VideoStatusContainer>
            <VideoStatus isDark={isDarkTheme}>
              {videoDetails.viewCount} views • {videoDetails.publishedAt}
            </VideoStatus>
            <SocialButtonsContainer>
              <SocialButton
                isActive={isLiked}
                color={isDarkTheme ? '#94a3b8' : '#64748b'}
                onClick={handleLike}
              >
                👍 Like
              </SocialButton>
              <SocialButton
                isActive={isDisliked}
                color={isDarkTheme ? '#94a3b8' : '#64748b'}
                onClick={handleDislike}
              >
                👎 Dislike
              </SocialButton>
              <SocialButton
                isActive={isSaved}
                color={isSaved ? '#2563eb' : isDarkTheme ? '#f9f9f9' : '#231f20'}
                onClick={handleSave}
              >
                💾 {isSaved ? 'Saved' : 'Save'}
              </SocialButton>
            </SocialButtonsContainer>
          </VideoStatusContainer>

          <HrLine />

          <ChannelContainer>
            <ChannelImage
              src={videoDetails.profileImageUrl}
              alt="channel logo"
            />
            <ChannelInfo>
              <ChannelName isDark={isDarkTheme}>
                {videoDetails.name}
              </ChannelName>
              <ChannelSubscribers isDark={isDarkTheme}>
                {videoDetails.subscriberCount} Subscribers
              </ChannelSubscribers>
            </ChannelInfo>
          </ChannelContainer>

          <ChannelDescription isDark={isDarkTheme}>
            {videoDetails.description}
          </ChannelDescription>
        </VideoDetailsContent>
      </VideoDetailsContainer>
    </>
  );
};

export default VideoDetails;
