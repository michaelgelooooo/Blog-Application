const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");


dotenv.config();


const userRoutes = require("./routes/user");
const postRoutes = require("./routes/post");
const errorHandler = require("./middleware/errorHandler");


const app = express();
const PORT = process.env.PORT || 4000;


function connectWithRetry() {
    mongoose
        .connect(process.env.MONGODB_STRING)
        .then(() => console.log("Database connection successful."))
        .catch((err) => {
            console.error("Database connection error.", err);
            // Exponential backoff: 2s, 4s, 8s, 16s, 30s max
            const delay = Math.min(2000 * Math.pow(2, connectWithRetry.attempts++), 30000);
            console.log(`Retrying connection in ${delay}ms...`);
            setTimeout(connectWithRetry, delay);
        });
}
connectWithRetry.attempts = 0;


mongoose.connection.on("disconnected", () => {
    console.log("Database disconnected. Attempting to reconnect...");
    connectWithRetry.attempts = 0; // Reset attempts on manual reconnect
    connectWithRetry();
});


connectWithRetry();


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes);


// Error handler
app.use(errorHandler);


if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`API is running at port ${PORT}.`);
    });
}

module.exports = { app, mongoose };