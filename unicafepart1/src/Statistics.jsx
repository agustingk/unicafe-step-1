import StatisticLine from "./StatisticLine"

const Statistics = (props) => {

    if(props.all === 0){
        return(
            <div>No feedback given</div>
        )
    }
    
    return(
        <>
            <StatisticLine text='average' value={props.average}/>
            <StatisticLine text='positive' value={props.positive}/>
        </>
    )
    
}

export default Statistics