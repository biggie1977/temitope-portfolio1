const Project = require('../models/Project')

/**
 * GET /api/projects
 * Return all projects, optionally filtered by category
 */
exports.getProjects = async (req, res, next) => {
  try {
    const filter = {}
    if (req.query.category) filter.category = req.query.category
    if (req.query.featured) filter.featured = req.query.featured === 'true'

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 })
    res.json({ success: true, count: projects.length, data: projects })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/projects/:id
 */
exports.getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' })
    res.json({ success: true, data: project })
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/projects
 */
exports.createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body)
    res.status(201).json({ success: true, data: project })
  } catch (error) {
    next(error)
  }
}

/**
 * PUT /api/projects/:id
 */
exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' })
    res.json({ success: true, data: project })
  } catch (error) {
    next(error)
  }
}

/**
 * DELETE /api/projects/:id
 */
exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' })
    res.json({ success: true, message: 'Project deleted' })
  } catch (error) {
    next(error)
  }
}
