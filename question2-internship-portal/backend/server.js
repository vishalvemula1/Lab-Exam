const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const internshipRoutes = require('./routes/internships');

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = 'mongodb+srv://2410080029_db_user:gX17RLuV0aQZxZ8g@cluster0.t2w5ivj.mongodb.net/internship_portal?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/internships', internshipRoutes);

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
