const express = require('express')
const router = express.Router()

const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController')

// Public
router.get('/', getProjects)
router.get('/:id', getProjectById)

// Admin (protect with auth middleware in production)
router.post('/', createProject)
router.put('/:id', updateProject)
router.delete('/:id', deleteProject)

module.exports = router
