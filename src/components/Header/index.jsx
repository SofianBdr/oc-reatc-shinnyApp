import { Link } from 'react-router-dom'
import styled from 'styled-components'
import colors from '../../utils/style/colors'
import logo from '../../assets/shiny-logo_shiny-logo-light 1.png'

const StyledLink = styled(Link)`
    padding: 10px;
    color: #8186a0;
    text-decoration: none;
    font-size: 18px;
    margin-left: 15px;
    ${(props) =>
    props.$isFullLink &&
    `color: white; border-radius: 30px; background-color: ${colors.primary}; padding-right: 25px; padding-left: 25px;`
  }
`

const StyledLogo = styled.img`
    max-width: 188px;
    max-height: 70px;
`

const StyledNavBar = styled.nav`
    padding-top: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
`

const StyledHeader = styled.header`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: 33px;
  padding-right: 33px;
`

function Header() {
  return (
    <StyledHeader>
      <StyledLogo src={logo} />
      <StyledNavBar>
        <StyledLink to="/">Accueil</StyledLink>
        <StyledLink to="/freelances">Profils</StyledLink>
        <StyledLink to="/survey/1" $isFullLink>
          Faire le test
        </StyledLink>
      </StyledNavBar>
    </StyledHeader>

  )
}

export default Header
