const Statistics = (props) => {

    if(props.all === 0){
        return(
            <div>No feedback given</div>
        )
    }
    else{
        return(
            <>
                <div>average: {props.average}</div>
                <div>positive: {props.positive}%</div>
            </>
        )
    }
}

export default Statistics