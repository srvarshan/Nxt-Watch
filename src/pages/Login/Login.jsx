import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import styled from 'styled-components';

const LoginContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: ${(props) => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  display: flex;
  justify-content: center;
  align-items: center;
`;

const FormContainer = styled.form`
  width: 280px;
  background-color: ${(props) => (props.isDark ? '#181818' : '#ffffff')};
  box-shadow: ${(props) => (props.isDark ? 'none' : '0px 8px 8px #f1f1f1')};
  border: none;
  border-radius: 10px;
  padding: 20px;
  display: flex;
  flex-direction: column;

  @media (min-width: 576px) {
    width: 380px;
  }
`;

const Logo = styled.img`
  width: 150px;
  align-self: center;
  margin-bottom: 20px;
`;

const InputGroup = styled.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;

const Label = styled.label`
  color: ${(props) => (props.isDark ? '#f9f9f9' : '#64748b')};
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 5px;
`;

const Input = styled.input`
  width: 100%;
  height: 35px;
  border: 2px solid #cccccc;
  padding-left: 15px;
  font-size: 15px;
  border-radius: 3px;
  outline: none;
  color: #64748b;
  background: transparent;
`;

const CheckboxContainer = styled.div`
  margin-top: 15px;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  margin-right: 8px;
  cursor: pointer;
`;

const CheckboxLabel = styled.label`
  color: ${(props) => (props.isDark ? '#f9f9f9' : '#1e293b')};
  font-weight: 500;
  font-size: 15px;
  cursor: pointer;
`;

const LoginButton = styled.button`
  width: 100%;
  height: 40px;
  color: #ffffff;
  background-color: #3b82f6;
  margin-top: 25px;
  font-weight: 500;
  font-size: 16px;
  outline: none;
  border: none;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background-color: #2563eb;
  }
`;

const ErrorMessage = styled.p`
  color: #ff0000;
  font-size: 10px;
  margin-top: 10px;
`;

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, { expires: 30 });
        navigate('/');
      } else {
        setError(data.error_msg || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    }
  };

  const isDark = false;

  return (
    <LoginContainer isDark={isDark}>
      <FormContainer isDark={isDark} onSubmit={handleLogin}>
        <Logo
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="website logo"
        />
        <InputGroup>
          <Label htmlFor="username" isDark={isDark}>
            USERNAME
          </Label>
          <Input
            id="username"
            type="text"
            placeholder="Username - rahul"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </InputGroup>
        <InputGroup>
          <Label htmlFor="password" isDark={isDark}>
            PASSWORD
          </Label>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password - rahul@2021"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>
        <CheckboxContainer>
          <Checkbox
            id="checkbox"
            type="checkbox"
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          <CheckboxLabel htmlFor="checkbox" isDark={isDark}>
            Show Password
          </CheckboxLabel>
        </CheckboxContainer>
        <LoginButton type="submit">Login</LoginButton>
        {error && <ErrorMessage>*{error}</ErrorMessage>}
      </FormContainer>
    </LoginContainer>
  );
};

export default Login;
