const mongoose = require('mongoose');


const connectDB = async () => {
const uri = process.env.MONGO_URI;
if (!uri) {
console.error('MONGO_URI not set in .env');
return;
}
try {
await mongoose.connect(uri, {
// useNewUrlParser: true,
// useUnifiedTopology: true
});
console.log('MongoDB Connected ✔');
} catch (err) {
console.error('Database Connection Failed ❌', err.message);
// optionally process.exit(1);
}
};


module.exports = connectDB;