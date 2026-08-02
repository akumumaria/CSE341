const express = require('express');
const router = express.Router();
const {
  getAllRegistrations,
  getRegistrationById,
  getRegistrationsByUserId,
  createRegistration,
  updateRegistration,
  deleteRegistration,
} = require('../controllers/registrationController');

// GET /registrations - Get all registrations
router.get('/', getAllRegistrations);

// GET /registrations/user/:userId - Get registrations by user ID (must be before /:id)
router.get('/user/:userId', getRegistrationsByUserId);

// GET /registrations/:id - Get registration by ID
router.get('/:id', getRegistrationById);

// POST /registrations - Create new registration
router.post('/', createRegistration);

// PUT /registrations/:id - Update registration
router.put('/:id', updateRegistration);

// DELETE /registrations/:id - Delete registration
router.delete('/:id', deleteRegistration);

module.exports = router;
