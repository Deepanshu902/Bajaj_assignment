import express from "express";
import cors from "cors";
import dotenv from "dotenv"

dotenv.config({
    path:'./.env'
})

const app  = express();

const response= {
    "user_id": "deepanshu_27062026",
    "email_id" : "deepanshu1177.be23@chitkarauniversity.edu.in",
    "college_roll_number": "2311981177",
    "hierarchies": [],
    "invalid_entries":[],
    "duplicate_entries":[],
    summary:{
        "total_trees":0,
        "total_cycles" :0,
        "largest_tree_root":0
    }

}

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({ limit: "16kb" }));

app.get("/bfnl",(req,res)=>{
    
    res.send(response)
})

app.listen(3000,()=>{
    console.log("Server is running");
}) 


