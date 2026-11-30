import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Notes from "./components/Notes.jsx"

function App() {

  const [healthApiResult, setHealthApiResult] = useState({});
  const [patientName, setPatientName] = useState("");
  const [meetingText, setMeetingText] = useState("");
  const [notes, setNotes] =  useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch("/api/health");
      if(!res.ok) {
        throw new Error("Error in fetching response from server");
      }
      const body = await res.json();
      if(!body)throw new Error("Error in extracting json body from response");
      setHealthApiResult(body);
      console.log(healthApiResult);
      console.log(body);
    }catch(err) {
      console.log("Error : " + err.message);
    }
    return;
  }

    async function fetchNotesData() {
    try {
      const notesRes = await fetch("/api/notes");
      const notesList = await notesRes.json();
      console.log(notesList.data);
      setNotes(notesList.data);
    }catch(err) {
      console.log("Error : ",err.message);
    }
  }

  useEffect(()=> {
    fetchData();
    fetchNotesData();
  },[]);

  async function handleSubmit(event) {
    event.preventDefault();
    const reqBody = {
      patientName : patientName,
      text : meetingText
    }
    const res = await fetch("/api/notes",{
      method : "POST",
      headers: {
          'Content-Type': 'application/json',
      },
      body : JSON.stringify(reqBody)
    });
    const resBody = await res.json();
    setPatientName("");
    setMeetingText("");
    fetchNotesData();
    return;
  }

  return (
    <div>
       <h1>Visit Notes</h1>
       <form onSubmit={handleSubmit}>
          <input placeholder="Enter Patient Name" value={patientName} onChange={(event) => {
            const val = event.target.value;
            setPatientName(val);
          }}></input>
          <input placeholder='Enter meeting notes' value={meetingText} onChange={(event) => {
            const meetingNote = event.target.value;
            setMeetingText(meetingNote);
          }}></input>
          <button>Submit Form</button>
       </form>
       <Notes notes={notes}/>
    </div>
  );
}

export default App
