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

export default function References(){
    useEffect(() => {
        document.title = "References | Esha's Resume";
    }, []);
    return(
        <PageWrapper>
            <Container>
               <Main id="main-content">
                   <p>Professional</p>
                   <p><i><b>Mr. Lee</b></i></p>
                   <ul>
                       <li>Computer Architect</li>
                       <li>1-234-567-8900</li>
                   </ul>

                   <p><i><b>Mr. Dalvi</b></i></p>
                   <ul>
                       <li>Software Engineer</li>
                       <li>1-650-345-8743</li>
                   </ul>

                   <p>Personal</p>

                   <p><i><b>Mr. Wadher</b></i></p>
                   <ul>
                       <li>Father</li>
                       <li>1-650-784-8790</li>
                   </ul>

                   <p><i><b>Mrs. Wadher</b></i></p>
                   <ul>
                       <li>Mother</li>
                       <li>1-650-456-8764</li>
                   </ul>

                   <p><i><b>Hannah</b></i></p>
                   <ul>
                       <li>Best Friend</li>
                       <li>1-714-673-9408</li>
                   </ul>
                </Main>
            </Container>
        </PageWrapper>
    );
}