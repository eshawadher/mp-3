import styled from "styled-components";
import { useEffect } from "react";

const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #dcd7c9;
    font-family: Inter, Copperplate, serif;
`;
const Container = styled.div`
    display: flex;
    flex-direction: row;
    align-items: stretch;
    flex: 1;
    
    @media (max-width: 750px) {  
        flex-direction: column;  
    }
`;

const Main = styled.main`
    flex: 1 1 auto;
    min-width: 0;
    padding: 20px; 
    
    p{
        margin-bottom: 15px;
    } 
    ul{
        margin-bottom: 40px;
    } 
    li {
        border-left: 3px solid #2c3930;
        padding-left: 12px;
        margin-bottom: 8px;
    }
`;
export default function Experiences(){
    useEffect(() => {
        document.title = "Experiences | Esha's Resume";
    }, []);

    return (
        <PageWrapper>
            <Container>
                <Main id="main-content">
                    <div>
                        <h4>
                            <strong>Social Media Marketing Intern at Gardeneur</strong> <br />
                            <em>Sunnyvale, California</em> <br />
                            August 2018 - June 2022
                        </h4>
                    </div>

                    <p>
                        <i><b>Social Media Marketing Intern at Gardeneur </b></i><br />
                        June 2023-August 2023
                    </p>
                    <ul>
                        <li>Designed digital artwork and infographics for plant sale events leading to a 20% increase in attendance.</li>
                        <li>Improved website user experience, increasing customer engagement by 5%.</li>
                        <li>Developed marketing strategies and engaged directly with customers to enhance service delivery.</li>
                    </ul>

                    <p>
                        <i><b>Women in Economics</b></i><br />
                        September 2022-May 2023
                    </p>
                    <ul>
                        <li>Conducted 10 outreach sessions for high school seniors, reaching 100+ students to promote economic literacy.</li>
                        <li>Improved website user experience, increasing customer engagement by 5%.</li>
                        <li>Developed marketing strategies and engaged directly with customers to enhance service delivery.</li>
                    </ul>

                    <p>
                        <i><b>Upsilon Pi Epsilon</b></i><br />
                        September 2023-Present
                    </p>
                    <ul>
                        <li>Led a research project focused on the application of AI in medicine, coordinating with a team of 5 researchers to ensure seamless collaboration and progress.</li>
                        <li>Explored AI algorithms for optimizing diagnostic processes, including predictive models for early disease detection, medical image analysis, and NLP to extract insights from patient records.</li>
                    </ul>

                    <p>
                        <i><b>Creative Lead for Sigma Delta Tau</b></i><br />
                        September 2023-Present
                    </p>
                    <ul>
                        <li>Created 10+ custom clothing designs for events, coordinating production with vendors, meeting deadlines, and staying within a 15% budget margin.</li>
                        <li>Oversaw distribution to 100+ participants, ensuring high satisfaction and timely delivery while incorporating feedback for future designs.</li>
                    </ul>
                </Main>
            </Container>
        </PageWrapper>
    );
}