//npm i styled-components
import styled from 'styled-components/native';

export const StyledContainer = styled.View`
    background-color: red;
    justify-content: center;
    `;


//this color here work as a prop 
export const StyledCustomText = styled.Text`
    color: ${({color}) => color};
    font-size: 30;
    `;
