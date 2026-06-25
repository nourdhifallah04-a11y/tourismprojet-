const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const dbConnect = require("./config/dbConnect");
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);


// Connexion MongoDB
dbConnect();

// Middleware
app.use(express.json());

// Routes
const userRouter = require('./routes/user');
app.use('/user', userRouter);  // 👈 cette ligne doit exister !

app.listen(3000, () => console.log('Server running on port 3000'));

app.use('/user', require('./routes/user'));




app.use('/destinations', require('./routes/destinationRoutes'));

app.use('/reservations', require('./routes/reservationRoutes'));
app.use('/trips', require('./routes/tripRoute'));
app.use('/hotels', require('./routes/hotelRoutes'));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});