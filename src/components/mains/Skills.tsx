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
    width: auto; 
    
    p {
        margin-bottom: 15px;
    } 
    ul {
        margin-bottom: 40px;
    } 
    li {
        border-left: 3px solid #2c3930;
        padding-left: 12px;
        margin-bottom: 8px;
    }
`;

export default function Skills(){
    useEffect(() => {
        document.title = "Skills | Esha's Resume";
    }, []);
    return (
        <PageWrapper>
            <Container>
                <Main id="main-content">
                    <p><i><b>Technical Skills</b></i></p>
                    <ul>
                        <li>Java</li>
                        <li>Python</li>
                        <li>C</li>
                        <li>X-86 Assembly</li>
                        <li>SQL</li>
                        <li>MongoDB</li>
                        <li>XML</li>
                        <li>Object Oriented Programming</li>
                        <li>File I/O</li>
                        <li>Software Testing</li>
                        <li>Docker Products</li>
                        <li>PyTorch</li>
                        <li>Node.js</li>
                        <li>Kubernetes</li>
                        <li>Git</li>
                        <li>Excel</li>
                        <li>PowerPoint</li>
                    </ul>
                    <p><i><b>Relevant Coursework</b></i></p>
                    <ul>
                        <li>Operating Systems</li>
                        <li>Computer Architecture</li>
                        <li>Data Structures</li>
                        <li>Discrete Mathematics</li>
                        <li>Probability in Computer Science</li>
                        <li>Linear Algebra</li>
                        <li>Combinatorics</li>
                        <li>Analysis of Algorithms</li>
                        <li>Software Engineering</li>
                    </ul>
                </Main>
            </Container>
        </PageWrapper>
    );
}