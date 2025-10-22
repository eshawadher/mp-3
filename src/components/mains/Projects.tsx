import styled from "styled-components";
import { useEffect, useState } from "react";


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

const Calc = styled.div`
    background-color: #d9e9cf;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 2px 2px 4px #2c3930;
    border: 1px solid #2c3930;
    max-width: 250px;
`;

const Keys = styled.div``;

const Row = styled.div`
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
    margin-top: 8px;
`;

const Label = styled.label`
    display: block;
    font-weight: 700;
    margin: 5px 0 8px 0;
`;
const Input = styled.input`
    width: 100%;
    border-radius: 8px;
    border: 1px solid #2c3930;
    padding: 6px 8px;
    background: #fff;
    outline: none;
`;

const Button = styled.button`
    flex: 1;
    background: #2c3930;
    color: #fff;
    border: 1px solid #2c3930;
    border-radius: 8px;
    padding: 8px 10px;
    cursor: pointer;
`;

const Output = styled.h3<{ negative?: boolean }>`
    color: ${(p) => (p.negative ? "red" : "black")};
`;

//<Output negative={isNegative}>{result}</Output>
function MiniCalculator() {
    const [first, setFirst] = useState("");
    const [second, setSecond] = useState("");
    const [result, setResult] = useState("");

    const parse = (v:string) => Number(v || 0);

    const setColoredResult = (value:number) => setResult(String(value));

    const addition = () => setColoredResult(parse(first) + parse(second));
    const subtraction = () => setColoredResult(parse(first) - parse(second));
    const multiplication = () => setColoredResult(parse(first) * parse(second));
    const division = () => setColoredResult(parse(first) / parse(second));

    const power = () => {
        const base = parse(first);
        const exp = parse(second);
        // integer-like loop to mimic your original logic
        let finalValue = 1;
        if (exp >= 0) {
            for (let i = 1; i <= exp; i++) finalValue *= base;
        } else {
            for (let i = 1; i < -exp; i++) finalValue *= base;
            finalValue = 1 / finalValue;
        }
        setColoredResult(finalValue);
    };

    const clearAll = () => {
        setFirst("");
        setSecond("");
        setResult("");
    };

    const numericResult = Number(result);
    const isNegative = !Number.isNaN(numericResult) && numericResult < 0;

    return (
        <Calc className="calc">
            <Keys className="keys">
                <Label htmlFor="first_number">First Number:</Label>
                <Input
                    id="first_number"
                    type="text"
                    value={first}
                    onChange={(e) => setFirst(e.target.value)}
                    placeholder="Enter First Number"
                />

                <Label htmlFor="second_number">Second Number:</Label>
                <Input
                    id="second_number"
                    type="text"
                    value={second}
                    onChange={(e) => setSecond(e.target.value)}
                    placeholder="Enter Second Number"
                />

                <Row className="row">
                    <Button onClick={addition}>+</Button>
                    <Button onClick={subtraction}>-</Button>
                    <Button onClick={multiplication}>*</Button>
                </Row>
                <Row className="row">
                    <Button onClick={division}>/</Button>
                    <Button onClick={power}>power</Button>
                    <Button onClick={clearAll}>clear</Button>
                </Row>
                <Output id="output" negative={isNegative}>{
                    result}
                </Output>
            </Keys>
        </Calc>
    );
}


export default function Projects(){
    useEffect(() => {
        document.title = "Projects | Esha's Resume";
        }, []);
    return(
        <PageWrapper>
            <Container>
                <Main id="main-content">
                    <p><i><b>File Backup and Restore</b></i></p>
                    <ul>
                        <li>
                            Developed a program in Java to back up and restore files or directories,
                            including file integrity checks using hash functions, and implemented
                            recursive directory traversal, error handling, and logging for tracking operations.
                        </li>
                    </ul>

                    <p><i><b>Enhanced Fibonacci Program (Java)</b></i></p>
                    <ul>
                        <li>
                            Developed a dynamic Fibonacci sequence calculator featuring iterative,
                            recursive, memoized, and dynamic programming implementations. Optimized for
                            performance using memoization and BigInteger for large inputs.
                        </li>
                        <li>
                            Designed a CLI interface for user interaction and implemented multithreading
                            for concurrent execution. Benchmarked and compared algorithmic efficiency
                            across different approaches.
                        </li>
                    </ul>

                    <p><i><b>Text Model Program</b></i></p>
                    <ul>
                        <li>
                            Created a text analysis and classification tool using Python, leveraging feature
                            extraction techniques and similarity scores to categorize documents effectively.
                        </li>
                    </ul>

                    <p><i><b>Air Quality Index App</b></i></p>
                    <ul>
                        <li>
                            Developed a mobile application that leverages an Air Quality API to provide real-time
                            air quality index (AQI) data for user-specified locations.
                        </li>
                        <li>
                            Implemented features such as location-based AQI retrieval, historical data visualization,
                            and health recommendations based on AQI levels.
                        </li>
                    </ul>

                    <p><i><b>Binary Calculator</b></i></p>
                    <ul>
                        <li>
                            Designed and implemented a binary calculator using X86 Assembly, capable of performing
                            arithmetic operations
                        </li>
                        <li>
                            Developed logic to handle binary conversions, overflow detection, and efficient memory usage
                            for real-time calculations.
                        </li>
                    </ul>
                    <MiniCalculator />
                </Main>
            </Container>
        </PageWrapper>
    );
}