const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database', 'Tools', 'Other'],
      default: 'Other',
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: 70,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', SkillSchema);
