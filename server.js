const express = require('express');
const connectDB = require('./config/db');
const employeeRouter = require('./router/employeeRouter');

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(express.json());

// Define Routes
app.use('/api/employees', employeeRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
