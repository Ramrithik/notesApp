require('dotenv').config();
console.log("MONGO_URI:", process.env.MONGO_URI); // 👈 Add this

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const notesRoute = require('./routes/notes');
app.use('/api/notes', notesRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
