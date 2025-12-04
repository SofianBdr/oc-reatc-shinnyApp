import styled from "styled-components"

const StyledPJob = styled.p`
    font-size: 20px;
    font-weight: 400;
`
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

function ResultListItem({label, description}) {
    return (
        <div style={{
            maxWidth: "700px"
        }}>
            <StyledPJob style={{
                textDecoration: "underline"
            }}>{capitalizeFirstLetter(label)}</StyledPJob>
            <StyledPJob style={{
                marginBottom: 25
            }}>{description}</StyledPJob>
        </div>
    )
}

export default ResultListItem