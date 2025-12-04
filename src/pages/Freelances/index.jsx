import { useEffect, useState } from 'react'
import Card from '../../components/Card'
import styled from 'styled-components'
import { Loader } from '../../utils/style/Atoms'

const CardsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 70px;
    grid-auto-rows: 340px;
`

const StyledFreePage = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 100px;
    margin-bottom: 100px;
`

function Freelances() {

    const [freelanceProfiles, setFreelanceProfiles] = useState([])
    const [dataLoading, setDataLoading] = useState(false)

    useEffect(() => {
        setDataLoading(true)
        fetch(`http://localhost:8000/freelances`)
            .then((response) => response.json()
                .then(data => {
                    setFreelanceProfiles(data.freelancersList)
                    setDataLoading(false)
                })
                .catch((error) => console.log(error))
            )
    }, [])

    return (
        <StyledFreePage>
            <p style={{
                color: "#2F2E41",
                fontSize: "30px"
            }}>Trouvez votre prestataire</p>
            <p style={{
                color: "#8186A0",
                fontSize: "20px"
            }}>Chez Shiny nous réunissons les meilleurs profils pour vous.</p>
            {dataLoading ? <Loader /> :
                <CardsContainer>
                {freelanceProfiles.map((freelance) => (
                    <Card
                        key={`${freelance.name}-${freelance.id}`}
                        label={freelance.name}
                        title={freelance.job}
                        picture={freelance.picture}
                    />
                ))}
            </CardsContainer>
            }
        </StyledFreePage>
    )
}

export default Freelances
