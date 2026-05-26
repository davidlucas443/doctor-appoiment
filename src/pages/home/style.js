import styled from "styled-components/native";

export const Container = styled.View`
  flex: 1;
  display: flex;
  padding: 64px 24px;
  background-color: #fff;
`;
export const Greeting = styled.View`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const GreetingTitle = styled.View`
  display: flex;
  gap: 6px;
`;
export const GreetingSpam = styled.Text`
  font-size: 16px;
  color: #8696bb;
`;
export const GreetingText = styled.Text`
  font-size: 20px;
  color: #0d1b34;
`;
export const GreetingAvatar = styled.Image`
  width: 56px;
  height: 56px;
`;
