import Header from "./Header.tsx";
import Nav from "./Nav.tsx";
import Footer from "./Footer.tsx";
import {Routes, Route} from "react-router";
import Home from "./mains/Home.tsx";
import Edu from "./mains/Edu.tsx";
import Experiences from "./mains/Experiences.tsx";
import Skills from "./mains/Skills.tsx";
import styled from "styled-components";
import Projects from "./mains/Projects.tsx";
import References from "./mains/References.tsx";

const Wrapper=styled.div`
    width: 100vw;
    margin: 0 auto;
    background: #DCD7C9;
`;

const Container=styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    
    
    @media screen and (max-width: 1000px) {
        flex-direction: column;
    }
`;

export default function Root(){
    return(
        <Wrapper>
            <Header/>
            <Container>
                <Nav/>
                <Routes>
                    <Route
                        path={`/`}
                        element={<Home/>}
                    />
                    <Route
                        path={`/education`}
                        element={<Edu/>}
                    />
                    <Route
                        path={`/experiences`}
                        element={<Experiences/>}
                    />
                    <Route
                        path={`/skills`}
                        element={<Skills/>}
                    />
                    <Route
                        path={`/projects`}
                        element={<Projects/>}
                    />
                    <Route
                        path={`/references`}
                        element={<References/>}
                    />
                </Routes>
            </Container>
            <Footer/>
        </Wrapper>
    )
}