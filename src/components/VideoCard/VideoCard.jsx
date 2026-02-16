import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { ThemeContext } from '../../context/ThemeContext';

const VideoListItem = styled.li`
  background: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-self: center;

  @media screen and (min-width: 768px) {
    width: 280px;
    margin-right: 20px;
  }
`;

const ThumbnailImage = styled.img`
  width: 100%;
`;

const VideoDetails = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;
`;

const ChannelProfile = styled.img`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  margin: 20px;
`;

const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 8px;
`;

const Title = styled.p`
  font-size: 15px;
  color: ${(props) => props.titleColor};
  margin: 0;
`;

const ChannelName = styled.p`
  font-size: 13px;
  color: ${(props) => props.channelColor};
  margin: 5px 0;
`;

const ViewsAndDate = styled.p`
  font-size: 12px;
  color: ${(props) => props.channelColor};
  margin: 0;
`;

const VideoCard = ({ video }) => {
  const { isDarkTheme } = useContext(ThemeContext);

  const titleColor = isDarkTheme ? '#f9f9f9' : '#313131';
  const channelColor = isDarkTheme ? '#94a3b8' : '#64748b';

  return (
    <Link to={`/videos/${video.id}`} style={{ textDecoration: 'none' }}>
      <VideoListItem>
        <ThumbnailImage src={video.thumbnailUrl} alt="video thumbnail" />
        <VideoDetails>
          <ChannelProfile src={video.profileImageUrl} alt="channel logo" />
          <ContentSection>
            <Title titleColor={titleColor}>{video.title}</Title>
            <ChannelName channelColor={channelColor}>{video.name}</ChannelName>
            <ViewsAndDate channelColor={channelColor}>
              {video.viewCount} views • {video.publishedAt}
            </ViewsAndDate>
          </ContentSection>
        </VideoDetails>
      </VideoListItem>
    </Link>
  );
};

export default VideoCard;
