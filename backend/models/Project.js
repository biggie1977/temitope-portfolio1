const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    tags: [{ type: String, trim: true }],
    category: {
      type: String,
      enum: ['Frontend', 'Fullstack', 'Backend', 'Design'],
      default: 'Frontend',
    },
    githubUrl: { type: String, trim: true },
    liveUrl: { type: String, trim: true },
    thumbnail: { type: String },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Project', projectSchema)
