const express = require('express');
const router = express.Router();
const Adoption = require('../models/adoption.model');
const User = require('../models/user.model');
const Pet = require('../models/pet.model');

// Get all adoptions
router.get('/', async (req, res) => {
  try {
    const adoptions = await Adoption.find()
      .populate('user', 'first_name last_name email')
      .populate('pet', 'name type')
      .lean();
    res.json({ success: true, data: adoptions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get adoption by ID
router.get('/:aid', async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.aid)
      .populate('user', 'first_name last_name email')
      .populate('pet', 'name type')
      .lean();
    
    if (!adoption) {
      return res.status(404).json({ success: false, error: 'Adoption not found' });
    }
    
    res.json({ success: true, data: adoption });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create a new adoption
router.post('/:uid/:pid', async (req, res) => {
  try {
    // Check if user exists
    const user = await User.findById(req.params.uid);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Check if pet exists
    const pet = await Pet.findById(req.params.pid);
    if (!pet) {
      return res.status(404).json({ success: false, error: 'Pet not found' });
    }

    // Check if adoption already exists
    const existingAdoption = await Adoption.findOne({
      user: req.params.uid,
      pet: req.params.pid
    });

    if (existingAdoption) {
      return res.status(400).json({ 
        success: false, 
        error: 'This user has already applied to adopt this pet' 
      });
    }

    // Create new adoption
    const adoption = new Adoption({
      user: req.params.uid,
      pet: req.params.pid,
      status: 'pending'
    });

    const savedAdoption = await adoption.save();
    
    res.status(201).json({ 
      success: true, 
      data: savedAdoption 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
