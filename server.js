
const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = 5050;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MONGO_URL = "mongodb://admin:qwerty@localhost:27017/?authSource=admin";
const client = new MongoClient(MONGO_URL);

// GET all users
app.get("/getUsers", async (req, res) => {
    try {
        await client.connect();
        console.log("Connected successfully to MongoDB");

        const db = client.db("dockertestapp-db");
        const data = await db.collection("users").find({}).toArray();

        res.send(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching users");
    }
});

// POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;
        console.log(userObj);

        await client.connect();
        console.log("Connected successfully to MongoDB");

        const db = client.db("dockertestapp-db");
        const data = await db.collection("users").insertOne(userObj);

        console.log(data);
        res.send("User added successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding user");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
