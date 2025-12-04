function joinCommaList(jobs) {
  return jobs
    .map(job => job.title || '') // fallback to empty string if no title
    .filter(Boolean)             // remove empty strings
    .join(', ');
}


function CommaList({jobs}) {

    console.log(jobs)
    const commaListed = joinCommaList(jobs)
    console.log(commaListed)

    return (
        <span>
            {commaListed}
        </span>
    )
}

export default CommaList