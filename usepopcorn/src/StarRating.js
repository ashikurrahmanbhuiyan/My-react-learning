const containerStyle = {
display : "flex",
alignItems : "center",
gap : "16px",
};

const startContainerStyle={
    display: "flex",
    gap : "4px",
}

const textStyle = {
    lineHeight : "0",
    margin: "1"
}

export default function StarRating({maxRating}){


    return <div style={containerStyle}>
        <div style={startContainerStyle}>
            {Array.from({length:maxRating},(_,i) =>(
                 <span style={textStyle}>S{i + 1} </span>
                ))}
        </div>
    </div> 
}