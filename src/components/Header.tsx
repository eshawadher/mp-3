import styled from "styled-components";

const StyledHeader = styled.header`
    height: 150px;
    padding-top: 45px;
    padding-inline: 24px;
    background: #2c3930;
    font-family: Inter, Copperplate, serif;
    color: #dcd7c9;
    text-align: left;
    
    @media (max-width: 750px) {  
        display: flex;  
        flex-direction: column;  
        align-items: center;  
        justify-content: center;  
        text-align: center;  
        padding-inline: 16px;  
        height: auto;  
        padding-block: 28px;
  }
`;

export default function Header(){
    return(
        <StyledHeader>
            <div>
                <h1>Esha Wadher</h1>
                <p>Welcome to my Online Resume and Personal Website! </p>
                <p>Contact Me!: email: eshaaw@bu.edu | phone: 650-943-3253 |</p>
            </div>
        </StyledHeader>
    )
}