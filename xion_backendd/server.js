const express=require('express')
const dotenv=require('dotenv')
const cors=require('cors')
const session=require("express-session")
const {MongoStore}=require("connect-mongo")

const connectDB=require("./config/db");

dotenv.config();

const app=express();

//middleware
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use(express.json());

// Session Configuration
app.use(session({
    name:"xions.sid",
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,

    store:MongoStore.create({
        mongoUrl:process.env.MONGO_URL,
        collectionName:"sessions",
        ttl:24 * 60 * 60
    }),
    cookie:{
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        maxAge:24 * 60 * 60 * 1000
    }
}));

app.get("/",(req,res)=>{
    res.send("Running..."); 
})

const hospitalRoutes=require("./routes/hospitalRoutes");
app.use("/api/hospital",hospitalRoutes);

const doctorRoutes=require("./routes/doctorRoutes");
app.use("/api/doctor",doctorRoutes);

const staffRoutes=require("./routes/staffRoutes");
app.use("/api/staff", staffRoutes);

const patientRoutes=require("./routes/patientRoutes");
app.use("/api/patient", patientRoutes);

const accountRecoveryRoutes=require("./routes/accountRecoveryRoutes");
app.use("/api/recovery",accountRecoveryRoutes);

const authRoutes=require("./routes/authRoutes");
app.use("/api/auth",authRoutes);

// Start server after MongoDB connection
const PORT=process.env.PORT;

const startServer=async()=>{
    try{
        await connectDB();

        app.listen(PORT,()=>{
            console.log(`Server is running on the port ${PORT}`); 
            console.log(`http://localhost:${PORT}/`);
        });
    }catch(error){
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer(); 