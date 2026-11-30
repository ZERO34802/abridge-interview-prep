import express from "express";
import connectDB from "./config/database.js";
import { notesModel } from "./models/notes.js";

const app = express();
app.use(express.json());

app.get("/api/health",(req,res) => {
    res.status(200).json({
        ok : true
    })
});

app.post("/api/notes",async (req,res) => {
    try {
        const body = req.body;
        let patientName = body.patientName;
        let text = body.text;
        if(typeof patientName === "string"  && typeof text === "string") {
            patientName = patientName.trim();
            if(patientName === "") {
                throw new Error("Invalid request data");
            }
            text = text.trim();
            if(text === "") {
                throw new Error("Invalid request data");
            }
            const notesObj = {
                patientName : patientName,
                text : text
            }
            const notesConn = new notesModel(notesObj);
            if(!notesConn) {
                throw new Error("Error in creating notes collection");s
            }
            const notesDoc = await notesConn.save();
            
            res.status(201).json({
                status : 201,
                data : notesDoc
            })
        }else {
            throw new Error("Invalid request data");
        }
    }catch(err) {
        res.status(400).json({
            status : 400,
            message : err.message
        });
    }
});

app.get("/api/notes",async (req,res) => {
    try {
        const allNotes = await notesModel.find({},null, {sort : {createdAt : -1}});
        if(allNotes.length === 0) {
            res.status(200).json({
                status : 200,
                data : [],
                message : "No Notes found"
            })
        }else {
            res.status(200).json({
                status : 200,
                data : allNotes,
                message : "Notes successfully returned"
            })
        }
    }catch(err) {
        res.status(500).json({
            status : 500,
            message : "Unknown Error, Please contact Support"
        })
    }
});

async function initApp() {
    try {
        await connectDB();
        app.listen(3001,() => {
            console.log("Server started on port : 3001");
        })
    }catch(err) {
        console.log("Error : " + err.message);
    }
}
initApp();