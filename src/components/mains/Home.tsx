import styled from "styled-components";
import {useEffect} from "react";

const StyledHome = styled.main`
    width: 100%;
    min-height: 100vh;
    font-family: Inter, Copperplate, serif;
    color: #2c3930;
    margin: 0;
    padding: 20px 40px;
    box-sizing: border-box;
    
    display: flex;
    flex-direction: column;
    text-align: left;
    
    #profile-image {
        margin-top: -10px;
        padding-bottom: 20px;
        max-width: 30%;
        height: auto;
        border: 10px double #2c3930;
  }
`;

export default function Home() {
    useEffect(() => {
        document.title = "Home | Esha's Resume";
        }, []);
    return (
        <>
            <StyledHome id="main-content">
                <div id="main">
                    <div id="main-image">
                        <img id="profile-image" src={`../../../websitepic.JPG`} alt="Esha Wadher"/>
                    </div>
                    <div id="main-text">
                        <p>
                            Hey There! My name is Esha Wadher ,and I am currently a senior at Boston University.
                            I am originally from San Francisco, California but have also lived in Madison, Wisconsin.
                            Originally, I had attended UW-Madison hoping to be a Biomedical Engineer but decided that
                            Computer Science was something that I was more suited for. I am set to graduate this
                            upcoming spring with my Bachelor's of Art degree in Computer Science. After graduation,
                            I hope that I will find my way into a Software Engineering role at a financial firm. I
                            would also like to further my academic career and attain my mba concentrating in Finance.
                        </p>
                    </div>
                </div>
                <p>
                    Welcome to my Website! Here you will find my most recent <i><b>Educational</b> </i>
                    and <i><b>Work</b></i> experiences!
                </p>
            </StyledHome>
        </>

    )
}