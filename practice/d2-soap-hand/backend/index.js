import express from "express";
import connectDB from "./config/database.js";
import { notesModel } from "./models/notes.js";
import cors from "cors";
process.loadEnvFile();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        ok : true
    });
});

app.post("/api/notes/generate",async (req,res)=>{
    const { transcript } = req.body;
    try {
        const claudeRes = await fetch("https://api.anthropic.com/v1/messages",{
            method : "POST",
            headers : {
                "x-api-key" : process.env.CLAUDE_API_KEY,
                "anthropic-version" : "2026-10-21",
                "content-type" : "application/json"
            },
            body : JSON.stringify(
                {
                    model:"claude-opus-5-5", 
                    max_tokens: 1024,
                    system : `
                    You are a transcript summarizing agent for medical conversation transcripts.
                                The user will give a transcript of a conversation between a patient and doctor.
                                You have to return a raw json response without any fences or special characters enclosing it as the summary of the conversation with only four fields
                                subjective, objective, assessment and plan.`,
                    messages : [
                        {
                            role : "user",
                            content : transcript
                        }
                    ]
                }
            )
        });
        if(!claudeRes.ok) {
            throw new Error("Error in fetching response");
        }
        const body = await claudeRes.json();
        const refinedBody = JSON.parse(body.content[0].text);
        console.log(refinedBody);
        if("subjective" in refinedBody && "objective" in refinedBody && "assessment" in refinedBody && "plan" in refinedBody) {
            const notesConn = new notesModel(
                {
                    transcript : transcript,
                    subjective : refinedBody.subjective,
                    objective : refinedBody.objective,
                    assessment : refinedBody.assessment,
                    plan : refinedBody.plan
                }
            )
            await notesConn.save();
            res.status(201).json(
                {
                    status : 201,
                    transcript : transcript,
                    data : refinedBody
                }
            )
        }else {
            throw new Error("Incorrect Claude Response format");
        }
    }catch(err) {
        res.status(502).json({
            status : 502,
            message : err.message
        })
    }
});

async function initApp() {
    try {
        await connectDB();
        app.listen(3001,() => {
            console.log("App is listening on port : 3001");
        });
    }catch(err) {
        console.log("Error : " + err.message);
    }
}
initApp();