import { useContext, useEffect } from "react";
import { SurveyContext } from "../../utils/context";
import { useFetch } from "../../utils/hooks";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { Loader } from "../../utils/style/Atoms";
import ResultListItem from "../../components/ResultListItem";
import CommaList from "../../components/CommaList";

function formatQueryParams(answers) {
  const answersNumbers = Object.keys(answers)

  return answersNumbers.reduce((prev, answerNumber, index) => {
    const isFirstAnswer = index === 0
    const separator = isFirstAnswer ? '' : '&'
    return `${prev}${separator}a${answerNumber}=${answers[answerNumber]}`
  })
}

const StyledCompWrapper = styled.div`
  margin-top: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 50px;
`

const StyledPreResults = styled.p`
  font-size: 31px;
  max-width: 460px;
  text-align: center;
`

const StyledResultLink = styled(Link)`
  margin-left: 40px;
  background: #5843E4;
  color: white;
  text-decoration: none;
  padding: 12px 33px;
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
const StyledListWrapper = styled.div`
`

function Results() {
  const { answers } = useContext(SurveyContext)
  const queryParams = formatQueryParams(answers)

  const { data, isLoading, error } = useFetch(`http://localhost:8000/results/?${queryParams}`)


  if (error) {
    return <span>Oups il y a eu un problème</span>
  }


  return (
    <div>
      {isLoading ? <Loader /> :
        <StyledCompWrapper>
          <StyledPreResults>
            Les compétences dont vous avez besoin : <CommaList jobs={data.resultsData} />
          </StyledPreResults>
          <StyledResultLink to="/freelances">Découvrez nos profils</StyledResultLink>
          <StyledListWrapper>
            {
              data && data.resultsData.map((job) => {
                return <ResultListItem label={job.title} description={job.description} />
              })
            }
          </StyledListWrapper>
        </StyledCompWrapper>
      }
    </div>
  );
}

export default Results;
