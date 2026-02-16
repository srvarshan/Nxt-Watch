import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import styled from 'styled-components';
import { ThemeContext } from '../../context/ThemeContext';

const NavContainer = styled.nav`
  background-color: ${(props) => (props.isDark ? '#212121' : '#f9f9f9')};
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-around;

  @media (min-width: 576px) {
    justify-content: space-between;
  }

  @media (min-width: 768px) {
    display: none;
  }
`;

const NavLogo = styled.img`
  width: 100px;

  @media (min-width: 576px) {
    margin-left: 15px;
  }
`;

const NavItemsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;

  @media (min-width: 768px) {
    margin-right: 25px;
  }
`;

const NavButton = styled.button`
  background: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
`;

const LargeNav = styled.nav`
  background-color: ${(props) => (props.isDark ? '#212121' : '#f9f9f9')};
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 767px) {
    display: none;
  }
`;

const ProfileImage = styled.img`
  width: 50px;
  margin-right: 10px;
`;

const LogoutBtn = styled.button`
  width: 100px;
  height: 40px;
  border: 2px solid ${(props) => props.logoutBtnColor};
  color: ${(props) => props.logoutBtnColor};
  font-weight: bold;
  margin-right: 10px;
  cursor: pointer;
  outline: none;
  background: transparent;
  font-size: 18px;
  border-radius: 5px;

  &:hover {
    background-color: ${(props) => props.logoutBtnColor}20;
  }
`;

const Navbar = () => {
  const { isDarkTheme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login');
  };

  const bgColor = isDarkTheme ? '#212121' : '#f9f9f9';
  const logoutBtnColor = isDarkTheme ? '#3b82f6' : '#3b82f6';
  const logoUrl = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png';

  return (
    <>
      <NavContainer isDark={isDarkTheme}>
        <NavLogo src={logoUrl} alt="website logo" />
        <NavItemsContainer>
          <NavButton onClick={toggleTheme}>🌙</NavButton>
          <NavButton>☰</NavButton>
          <NavButton>👤</NavButton>
        </NavItemsContainer>
      </NavContainer>

      <LargeNav isDark={isDarkTheme} style={{ backgroundColor: bgColor }}>
        <NavLogo src={logoUrl} alt="website logo" />
        <NavItemsContainer>
          <NavButton onClick={toggleTheme}>🌙</NavButton>
          <ProfileImage
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
          />
          <LogoutBtn
            type="button"
            logoutBtnColor={logoutBtnColor}
            onClick={handleLogout}
          >
            Logout
          </LogoutBtn>
        </NavItemsContainer>
      </LargeNav>
    </>
  );
};

export default Navbar;
