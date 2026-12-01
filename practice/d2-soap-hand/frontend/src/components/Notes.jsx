const Notes = ({data}) => {

    if(data == null || Object.keys(data).length === 0) {
        return (
            <div>

            </div>
        )
    }

    return (
        <div>
            <h2>Below is the summary generated</h2>
            <ul>
                {
                    Object.entries(data).map(([key,value])=>{
                        return (
                            <li key={key}> {key} : {value} </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default Notes;