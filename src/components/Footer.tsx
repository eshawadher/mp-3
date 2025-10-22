import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledFooter = styled.footer`
    padding: 32px 16px;     
    text-align: center;
    background: #2c3930;
    color: #dcd7c9;

    a{
        color: #dcd7c9; 
        text-decoration: underline; 
    }
`;
export default function Footer(){
    return(
        <StyledFooter>
            <p>All Rights Reserved by Esha Wadher <Link to="../credits/credits.html"> Credits</Link> &copy;</p>
            <div id="time-date"></div>
        </StyledFooter>
    )
}