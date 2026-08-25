const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   POST api/users/favorites
// @desc    Toggle favorite travel option
// @access  Private
router.post('/favorites', auth, async (req, res) => {
  const { optionId } = req.body;
  if (!optionId) return res.status(400).json({ message: 'Option ID is required' });

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isFavIndex = user.favorites.indexOf(optionId);
    let message = '';
    if (isFavIndex > -1) {
      // Remove from favorites
      user.favorites.splice(isFavIndex, 1);
      message = 'Removed from favorites';
    } else {
      // Add to favorites
      user.favorites.push(optionId);
      message = 'Added to favorites';
    }
    await user.save();
    res.json({ message, favorites: user.favorites });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/users/favorites
// @desc    Get user favorites populated
// @access  Private
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.favorites);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/users/saved-searches
// @desc    Save search configuration
// @access  Private
router.post('/saved-searches', auth, async (req, res) => {
  const { mode, source, destination, date, passengers } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Check if duplicate search exists
    const duplicate = user.savedSearches.find(
      s => s.mode === mode &&
           s.source.toLowerCase() === source.toLowerCase() &&
           s.destination.toLowerCase() === destination.toLowerCase() &&
           s.date === date
    );

    if (duplicate) {
      return res.status(400).json({ message: 'Search already saved' });
    }

    user.savedSearches.push({ mode, source, destination, date, passengers });
    await user.save();
    res.json(user.savedSearches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/users/saved-searches
// @desc    Get user saved searches
// @access  Private
router.get('/saved-searches', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.savedSearches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/users/saved-searches/:id
// @desc    Delete a saved search
// @access  Private
router.delete('/saved-searches/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.savedSearches = user.savedSearches.filter(s => s._id.toString() !== req.params.id);
    await user.save();
    res.json(user.savedSearches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/users/recent-searches
// @desc    Add to recent searches (limit to last 5)
// @access  Private
router.post('/recent-searches', auth, async (req, res) => {
  const { mode, source, destination, date, passengers } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Filter out same search to prevent spam and shift it to the top
    user.recentSearches = user.recentSearches.filter(
      s => !(s.mode === mode &&
             s.source.toLowerCase() === source.toLowerCase() &&
             s.destination.toLowerCase() === destination.toLowerCase() &&
             s.date === date)
    );

    user.recentSearches.unshift({ mode, source, destination, date, passengers });

    // Limit to 5
    if (user.recentSearches.length > 5) {
      user.recentSearches.pop();
    }

    await user.save();
    res.json(user.recentSearches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/users/recent-searches
// @desc    Get user recent searches
// @access  Private
router.get('/recent-searches', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.recentSearches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
