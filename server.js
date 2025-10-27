const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ STEP 1: CORS SABSE PEHLE (express.json() se pehle)
app.use(cors({
  origin: 'http://localhost:3001',
  // origin: 'https://fullstck-collgeduniya-frontend.onrender.com',
  credentials: true,
  // methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  // allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});


app.use('/api/auth', require('./routes/auth'));
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err));

// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is LIVE!' });
});



// College Schema
const collegeSchema = new mongoose.Schema({
  name: String,
  stream: String,
  location: String,
  fees: String,
  ranking: Number,
  cutoff: Number,
  campusSize: String,
  established: Number,
  students: Number,
  affiliation: String,
  courses: String,
  facilities: String,
  description: String,
  image: String,
  rating: Number
});

const College = mongoose.model('College', collegeSchema);

// ✅ GET Route with Logs
app.get('/colleges', async (req, res) => {
  console.log('📥 GET /colleges');
  try {
    const colleges = await College.find();
    console.log(`✅ Found ${colleges.length} colleges`);
    res.json(colleges);
  } catch (error) {
    console.error('❌ GET Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ POST Route with Detailed Logs
app.post('/colleges', async (req, res) => {
  console.log('📥 POST /colleges - Request received');
  console.log('📦 Body:', req.body);
  
  try {
    const college = new College(req.body);
    const saved = await college.save();
    console.log('✅ College saved with ID:', saved._id);
    res.status(201).json(saved);
  } catch (error) {
    console.error('❌ Save Error:', error.message);
    res.status(400).json({ error: error.message });
  }
});

// ✅ PUT Route
app.put('/colleges/:id', async (req, res) => {
  console.log(`📥 PUT /colleges/${req.params.id}`);
  try {
    const updated = await College.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    console.log('✅ College updated');
    res.json(updated);
  } catch (error) {
    console.error('❌ Update Error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ✅ DELETE Route
app.delete('/colleges/:id', async (req, res) => {
  console.log(`📥 DELETE /colleges/${req.params.id}`);
  try {
    await College.findByIdAndDelete(req.params.id);
    console.log('✅ College deleted');
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('❌ Delete Error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Server Start
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});