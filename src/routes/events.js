const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');

// GET /events - Get all events
router.get('/', getAllEvents);

// GET /events/:id - Get event by ID
router.get('/:id', getEventById);

// POST /events - Create new event
router.post('/', createEvent);

// PUT /events/:id - Update event
router.put('/:id', updateEvent);

// DELETE /events/:id - Delete event
router.delete('/:id', deleteEvent);

module.exports = router;
