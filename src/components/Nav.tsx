import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledNav = styled.nav`
    background: #3f4f44;
    border-right: 6px solid #2c3930;
    padding: 16px;
    flex: 0 0 320px;
    max-width: 360px;

    @media (max-width: 1000px) {
        flex: 0 0 auto;
        max-width: none;
        padding: 12px 8px;
        border-right: 0;           
        border-bottom: 6px solid #2c3930;
    }
`;

const StyledList = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;

    display: flex;
    flex-direction: column;
    gap: 14px;

    @media (max-width: 1000px) {
        flex-direction: row;
        flex-wrap: nowrap;        
        gap: 8px;
        padding-bottom: 4px;        
    }
`;

const StyledListItem = styled.li`
    display: flex;
    padding-bottom: 30px;

    @media (max-width: 1000px) {
        padding-bottom: 0;
        flex: 0 0 auto;           
    }
`;

const StyledLink = styled(Link)`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;

    height: 64px;             
    padding: 0 12px;
    text-align: center;

    background-color: #2c3930;
    border: 3px solid #dcd7c9;
    border-radius: 8px;
    color: #dcd7c9;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;       

    @media (max-width: 1000px) {
        height: auto;              
        padding: 10px 10px;      
        font-size: 0.95rem;
        line-height: 1.2;
        flex: 0 0 auto;           
    }
`;

export default function Nav(){
    return(
        <StyledNav>
            <StyledList>
                <StyledListItem><StyledLink to="/">Home</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/experiences">Experiences</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/education">Education</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/skills">Skills</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/projects">Projects</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/references">References</StyledLink></StyledListItem>
            </StyledList>
        </StyledNav>

    )
}