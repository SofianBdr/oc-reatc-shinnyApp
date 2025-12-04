import { Link } from 'react-router-dom'
import homeCall from '../../assets/home.png'
import styled from 'styled-components'

const StyledHomeWrapper = styled.div`
  background-color: #F9F9FC;
  padding-top: 140px;
  padding-bottom: 500px;
  margin-right: 32px;
  margin-left: 32px;
  margin-top: 120px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const StyledHomeText = styled.p`
  font-size: 50px;
  margin-left: 40px;
`
const StyledHomeCallImg = styled.img`
  max-width: 540px;
  margin-right: 40px;
`

const StyledHomeLink = styled(Link)`
  margin-left: 40px;
  background: #5843E4;
  color: white;
  text-decoration: none;
  padding: 12px 24px;
  border-radius: 29px;
  font-weight: 600;
  cursor: pointer;
  &:hover {
    background: linear-gradient(
      135deg,
      #7661FF 0%,
      #5843E4 100%
    );
  }
`

function Home() {
  return (
    <StyledHomeWrapper>
      <div>
        <StyledHomeText>Repérez vos besoins,<br />
          on s’occupe du reste,<br />
          avec les meilleurs<br />
          talents</StyledHomeText>
        <StyledHomeLink to="/survey/1">Faire le test</StyledHomeLink>
      </div>
      <StyledHomeCallImg src={homeCall} />
    </StyledHomeWrapper>
  )
}

export default Home
