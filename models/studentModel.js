const mongoose=require('mongoose');
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  studentId: { type: String, required: true, unique: true },
  class: { type: String, required: true },
  subjects: {
    Mathematics: Number,
    English: Number,
    Science: Number,
    'Social Studies': Number,
    Kiswahili: Number
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports= mongoose.model('Student', studentSchema);
