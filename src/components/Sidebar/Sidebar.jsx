import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { ThemeContext } from '../../context/ThemeContext';

const SidebarContainer = styled.div`
  width: 18%;
  height: 100vh;
  padding-left: 25px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${(props) => (props.isDark ? '#231f20' : '#f8fafc')};

  @media (max-width: 991px) {
    width: 25%;
  }

  @media (max-width: 767px) {
    display: none;
  }
`;

const SideMenuContainer = styled.ul`
  list-style-type: none;
  margin-top: 35px;
  padding-left: 0px;
`;

const MenuListItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  padding-left: 5px;
  padding: 10px 15px;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.bgHover};
  }

  a {
    text-decoration: none;
    font-size: 16px;
    font-weight: 600;
    color: ${(props) => props.textColor};
    display: flex;
    align-items: center;
    gap: 15px;
    width: 100%;
  }
`;

const ContactContainer = styled.div`
  width: 100%;
`;

const ContactHeading = styled.p`
  color: #424242;
  font-size: 17px;
  font-weight: 500;
  margin-bottom: 30px;
`;

const ContactLogo = styled.img`
  width: 35px;
  margin-right: 15px;
  cursor: pointer;
`;

const ContactDescription = styled.p`
  color: #424242;
  font-weight: bold;
  font-size: 17px;
  line-height: 1.5;
`;

const Sidebar = () => {
  const { isDarkTheme } = useContext(ThemeContext);

  const bgColor = isDarkTheme ? '#231f20' : '#f8fafc';
  const textColor = isDarkTheme ? '#f8fafc' : '#1e293b';
  const bgHover = isDarkTheme ? '#424242' : '#cbd5e1';

  return (
    <SidebarContainer isDark={isDarkTheme}>
      <SideMenuContainer>
        <MenuListItem bgHover={bgHover} textColor={textColor}>
          <Link to="/">🏠 Home</Link>
        </MenuListItem>
        <MenuListItem bgHover={bgHover} textColor={textColor}>
          <Link to="/trending">🔥 Trending</Link>
        </MenuListItem>
        <MenuListItem bgHover={bgHover} textColor={textColor}>
          <Link to="/gaming">🎮 Gaming</Link>
        </MenuListItem>
        <MenuListItem bgHover={bgHover} textColor={textColor}>
          <Link to="/saved-videos">📌 Saved Videos</Link>
        </MenuListItem>
      </SideMenuContainer>

      <ContactContainer>
        <ContactHeading>CONTACT US</ContactHeading>
        <div>
          <ContactLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="facebook"
          />
          <ContactLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="twitter"
          />
          <ContactLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="linkedin"
          />
        </div>
        <ContactDescription>
          Enjoy! Now to see your channels and recommendations!
        </ContactDescription>
      </ContactContainer>
    </SidebarContainer>
  );
};

export default Sidebar;
