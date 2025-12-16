const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

// 1. USE ENVIRONMENT VARIABLES (for flexibility & Docker compatibility)
// Reads PORT from environment or defaults to 5050
const PORT = process.env.PORT || 5050;

// Reads MONGO_URL from environment or defaults to the Docker service name 'mongo'
const MONGO_URL = process.env.MONGO_URL || "mongodb://admin:qwerty@mongo:27017";

// Client instance (initialized, but not connected yet)
const client = new MongoClient(MONGO_URL);

// Middleware remains the same
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// -------------------------------------------------------------
// IMPORTANT: Database connection must be established once globally
// -------------------------------------------------------------

// Function to handle database connection and server start
async function run() {
  try {
    // Connect to MongoDB ONCE
    await client.connect();
    console.log("MongoDB client successfully connected and ready.");

    // Get a reference to the database and implicitly handle the users collection
    const db = client.db("my-db");
    const usersCollection = db.collection("users");

    // GET all users (No connect/close calls here)
    app.get("/getUsers", async (req, res) => {
      // Find data using the persistent connection
      const data = await usersCollection.find({}).toArray();
      res.send(data);
    });

    // POST new user (No connect/close calls here)
    app.post("/addUser", async (req, res) => {
      const userObj = req.body;
      console.log(req.body);

      // Insert data using the persistent connection
      const data = await usersCollection.insertOne(userObj);
      console.log("Data inserted in DB:", data.insertedId);

      // Send a response back to the client
      res.send("User added successfully!");
    });

    // Start the Express server ONLY after the database is connected
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB or start server:", err);
    // Exit process if connection fails
    process.exit(1);
  }
}

// Execute the async run function to start the application
run();
