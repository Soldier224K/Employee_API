const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connString = process.env.MONGO_URI || 'mongodb+srv://stocklineowner_db_user:stockline%40mongodv@cluster0.dg7czb1.mongodb.net/?appName=Cluster0&retryWrites=true&w=majority';
        await mongoose.connect(connString);
        console.log('MongoDB connected');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};

module.exports = connectDB;