import errorImage from '../../assets/error404.png'
import styled from 'styled-components'

const StyledHomeWrapper = styled.div`
  background-color: #F9F9FC;
  padding-top: 140px;
  padding-bottom: 500px;
  margin-right: 32px;
  margin-left: 32px;
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

const Styled404Txt = styled.p`
  font-size: 31px;
`

function Error() {
  return (
    <StyledHomeWrapper>
      <Styled404Txt>Oups...</Styled404Txt>
      <img style={
        {
          maxWidth: "875px"
        }
      } src={errorImage} />
      <Styled404Txt>Il semblerait qu’il y ait un problème</Styled404Txt>
    </StyledHomeWrapper>
  )
}

export default Error
