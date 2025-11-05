import express from 'express';
import cors from 'cors';
import {MongoClient} from 'mongodb';
import { use } from 'react';

const app = express();
app.use(cors());  //Enable Cross Origin
app.use(express.json()); //Enable JSON for transactions

const url = "mongodb+srv://kpn5848:Pwd100619@cluster0.ecszaax.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "erp";
const client = new MongoClient(url); //Object for MongoDB

const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

//Testing Service
app.get("/", async (req, res)=>{
    res.status(200).json("Hello World from Express JS");
});

//SIGN UP OPERATION
app.post("/signup", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email});
        if(user)
            return res.status(200).json("Email ID already exist");

        await db.collection("users").insertOne(req.body); //INSERT

        res.status(200).json("Registered Successfully");
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});

//LOGIN OPERATION
app.post("/login", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email, password: req.body.password});
        if(!user)
            return res.status(200).json("301::Invalid Credentials!");

        res.status(200).json("300::Login Success");
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});

//FETCH USER'S FULL NAME
app.post("/getfullname", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email});
        const menus = await db.collection("menus").find().toArray();
        if(!user)
            return res.status(200).json("301::Invalid User!");

        res.status(200).json({user: user, menus: menus});
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});