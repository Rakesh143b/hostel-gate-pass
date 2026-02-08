const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

dotenv.config();

const port = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Connect to Database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));


// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/gatepasses', require('./routes/gatepassRoutes'));

app.listen(port, () => console.log(`Server started on port ${port}`));
