const Notes = ({ notes }) => {
    if(notes.length === 0) {
        return (
            <h2> No notes yet </h2>
        )
    }

    return (
        <div>
            <ul>
                {
                    notes.map((noteObj) => {
                        return (
                            <li key={noteObj._id}>{noteObj.patientName} : {noteObj.text} </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default Notes;