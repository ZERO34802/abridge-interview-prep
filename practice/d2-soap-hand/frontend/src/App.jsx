import { useState, useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Loading from './components/Loading'
import Notes from './components/Notes'
import './App.css'

function App() {
  const [transcript, setTranscript] = useState("");
  const [loadingState, setLoadingState] = useState(false);
  const [soap, setSoap] = useState({});

  useEffect(() => {
  },[]);

  async function generateResponse() {
    try {
      const llmRes = await fetch("/api/notes/generate", {
        method : "POST",
        headers : {
          "content-type" : "application/json"
        },
        body : JSON.stringify({
          "transcript" : transcript
        })
      });
      const llmBody = await llmRes.json();
      setSoap(llmBody.data);
      setLoadingState(false);
      setTranscript("");
    }catch(err) {
      setLoadingState(false);
      console.log("Error : " + err.message);
    }
  }

  async function handleGenerateSubmit() {
    try {
      const res = generateResponse();
      setLoadingState(true);
    }catch(err){
      setLoadingState(false);
      console.log("Error : " + err.message);
    }
  }

  if(loadingState === true) {
    return <Loading/>;
  }

  return (
    <div>
        <h1> Visit Summary Generator </h1>
        <textarea className="" placeholder='Enter the Transcript' value={transcript} onChange={(e)=>{
          setTranscript(e.target.value);
        }}>
        </textarea>
        <button onClick={handleGenerateSubmit}>Generate SOAP Analysis</button>
        <Notes data={soap}/>
    </div>
  )
}

export default App
