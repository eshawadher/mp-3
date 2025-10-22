import styled from "styled-components";
import { useEffect } from "react";

const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #dcd7c9;
    font-family: Inter, Copperplate, serif;
`;

const Main = styled.main`
    flex: 1 1 auto;
    padding: 20px;
    min-width: 0;
`;

const Section = styled.section`
    margin-bottom: 40px; 
    p {
        margin-bottom: 15px;
    }

    ul {
        margin-bottom: 20px;
    }

    li {
        border-left: 3px solid #2c3930;
        padding-left: 12px;
        margin-bottom: 8px;
    }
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
export default function Edu(){
    useEffect(() => {
        document.title = "Education | Esha's Resume";
    }, []);
    return(
        <PageWrapper>
            <Container>
                <Main>
                    <Section>
                        <p>
                            <i><b>Fremont High School</b></i> <br />
                            Sunnyvale, California <br />
                            August 2018 - June 2022
                        </p>
                        <ul>
                            <li>Attended Fremont High School in Sunnyvale, California for four years.</li>
                            <li>Experienced a full high school journey, growing academically, socially, and personally across all four years.</li>
                            <li>Built long-term connections with teachers, classmates, and the wider school community.</li>
                            <li>Active member of the Red Cross Club, contributing to community service initiatives and volunteer activities.</li>
                            <li>Captain of the Varsity Tennis Team, leading teammates, representing the school in competitions, and demonstrating leadership on and off the court.</li>
                        </ul>
                    </Section>
                    <Section>
                        <p>
                            <i><b>The University of Wisconsin-Madison</b></i> <br />
                            Madison, Wisconsin <br />
                            September 2022 - May 2023
                        </p>
                        <ul>
                            <li>Attended the University of Wisconsin–Madison, majoring in Biomedical Engineering, for freshman year of college.</li>
                            <li>Gained exposure to a large research university environment with a diverse student body and academic opportunities.</li>
                            <li>Completed a foundational year of coursework that strengthened skills in STEM, writing, and critical thinking.</li>
                            <li>Adapted to college-level academics, independence, and time management.</li>
                            <li>Built connections with professors, classmates, and student organizations on campus.</li>
                            <li>Member of Women in Economics, engaging with peers and faculty while exploring academic and career pathways in economics.</li>
                            <li>Member of the Society of Women Engineers (SWE), supporting women in STEM and participating in professional development and networking opportunities.</li>
                        </ul>
                    </Section>
                    <Section>
                        <p>
                            <i><b>Boston University</b></i> <br />
                            Boston, Massachusetts <br />
                            Expected Graduation 2026
                        </p>
                        <ul>
                            <li>Transferred to Boston University in 2023 after completing freshman year at UW–Madison.</li>
                            <li>Currently pursuing an undergraduate degree in Computer Science with an expected graduation in 2026.</li>
                            <li>Immersed in BU’s academic environment, balancing coursework, campus involvement, and professional development.</li>
                            <li>Building new connections with faculty, peers, and student organizations at BU.</li>
                            <li>Continuing to strengthen leadership, technical, and collaborative skills through academic and extracurricular engagement.</li>
                            <li>Member of Sigma Delta Tau Sorority; serve as Apparel Chair and Panhellenic Recruitment Marshall.</li>
                            <li>Member of Upsilon Pi Epsilon, the international honor society for computing and information disciplines.</li>
                        </ul>
                    </Section>
                </Main>
            </Container>
        </PageWrapper>
    );
}