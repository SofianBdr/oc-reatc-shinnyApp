import PropTypes from "prop-types"
import styled from 'styled-components'
import colors from "../../utils/style/colors"

const CardLabel = styled.span`
    color: black;
    font-size: 25px;
    font-weight: bold;
    text-align: center;
`

const CardImage = styled.img`
    height: 148px;
    width: 148px;
    border-radius: 50%;
    margin: auto;
`

const CardWrapper = styled.div`
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    display: flex;
    flex-direction: column;
    padding: 32px;
    background-color: ${colors.backgroundLight};
    border-radius: 30px;
    width: 350px;
    transition: 200ms;
    &:hover {
        cursor: pointer;
        box-shadow: 2px 2px 10px #e2e3e9;
        background-color: ${colors.secondary}
    }
`

function Card({ label='Nom par défault', title='Job par défault', picture='https://www.google.com/imgres?q=picture&imgurl=https%3A%2F%2Fmedia.licdn.com%2Fdms%2Fimage%2Fv2%2FD5612AQE8NiooxTxA3w%2Farticle-cover_image-shrink_720_1280%2Farticle-cover_image-shrink_720_1280%2F0%2F1695825196046%3Fe%3D2147483647%26v%3Dbeta%26t%3D2zU71mKLxGihkNQB5eMDjCgbD7srasN1gyEqowXMGV4&imgrefurl=https%3A%2F%2Fwww.linkedin.com%2Fpulse%2Fwhat-difference-between-picture-photo-photoshopexpert&docid=rt4bOrj7iKWEuM&tbnid=hjlTmHQkykZqwM&vet=12ahUKEwitxenT2aGRAxVRnycCHSmtO8AQM3oECBwQAA..i&w=1270&h=720&hcb=2&ved=2ahUKEwitxenT2aGRAxVRnycCHSmtO8AQM3oECBwQAA' }) {
    return (
        <CardWrapper style={{ display: 'flex', flexDirection: 'column', padding: "25px" }}>
            <span style={{
                fontSize: "22px",
                color: "#5843E4",
            }}>{title}</span>
            <CardImage src={picture} alt="freelance" height={80} width={80} />
            <CardLabel>{label}</CardLabel>
        </CardWrapper>
    )
}

Card.propTypes = {
    label: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    picture: PropTypes.string.isRequired
}

Card.defaultProps = {
    label: 'Mon nom Par default',
}

export default Card