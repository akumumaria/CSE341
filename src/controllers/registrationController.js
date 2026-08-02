const Registration = require('../models/registration');
const mongoose = require('mongoose');

// Get all registrations
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('eventId').populate('userId');
    res.status(200).json(registrations);
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get registration by ID
const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid registration ID' });
    }
    
    const registration = await Registration.findById(id).populate('eventId').populate('userId');
    
    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    
    res.status(200).json(registration);
  } catch (error) {
    console.error('Error fetching registration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get registrations by user ID
const getRegistrationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const registrations = await Registration.find({ userId }).populate('eventId').populate('userId');
    res.status(200).json(registrations);
  } catch (error) {
    console.error('Error fetching user registrations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create new registration
const createRegistration = async (req, res) => {
  try {
    const registrationData = req.body;
    
    // Validate required fields
    const requiredFields = ['eventId', 'userId'];
    const missingFields = requiredFields.filter(field => !registrationData[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        error: 'Missing required fields', 
        missingFields 
      });
    }
    
    // Check if eventId and userId are valid
    if (!mongoose.Types.ObjectId.isValid(registrationData.eventId)) {
      return res.status(400).json({ error: 'Invalid event ID' });
    }
    
    if (!mongoose.Types.ObjectId.isValid(registrationData.userId)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    
    const registration = await Registration.create(registrationData);
    const populatedRegistration = await Registration.findById(registration._id).populate('eventId').populate('userId');
    
    res.status(201).json(populatedRegistration);
  } catch (error) {
    console.error('Error creating registration:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation error', details: error.message });
    }
    
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update registration
const updateRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const registrationData = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid registration ID' });
    }
    
    const registration = await Registration.findByIdAndUpdate(
      id, 
      registrationData, 
      { 
        new: true,
        runValidators: true 
      }
    ).populate('eventId').populate('userId');
    
    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    
    res.status(200).json(registration);
  } catch (error) {
    console.error('Error updating registration:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation error', details: error.message });
    }
    
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete registration
const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid registration ID' });
    }
    
    const registration = await Registration.findByIdAndDelete(id);
    
    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting registration:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllRegistrations,
  getRegistrationById,
  getRegistrationsByUserId,
  createRegistration,
  updateRegistration,
  deleteRegistration,
};
