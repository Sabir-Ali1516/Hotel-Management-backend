import express from 'express'
import connectDB from './config/db.js'
import router from './routes/authRoutes.js';
import morgan from 'morgan';
import fs from 'fs'
import path from 'path';
import cors from 'cors';

const corsOptions ={
  origin:'http://localhost:3000', 
  credentials:true,            //access-control-allow-credentials:true
  optionSuccessStatus:200
}

// Ensure that the log directory exists
const logDirectory = 'C:/LogData';

// Check if the 'LogData' directory exists, if not, create it
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true });
}

const logFilePath = path.join(logDirectory, 'log.txt');  // Full path to log.txt

const app = express();
const port = 5000;

// Database connection
connectDB();
//app.use('./uploads', express.static('uploads'));
// Create a write stream in append mode
const logStream = fs.createWriteStream(logFilePath, { flags: 'a' });



// Morgan to log to 'log.txt' in addition to console
app.use(morgan('dev'));  // For console output
app.use(morgan('combined', { stream: logStream }));  // To log to log.txt

app.use(cors(corsOptions));
app.use(express.json());
app.use('/', router);

app.get('/', (req, res) => {
  res.send('It\'s my main site');
});

// app.listen(port, () => {
//   console.log(`Server connected on http://localhost:${port}`);
// });

module.exports=app
