let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let userModel = require('../../models/user');
let User = userModel.User;

/* POST Login User (Returns JSON for Angular) */
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      // Send user details back as JSON so Angular can store them and update the navbar
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          displayName: user.displayName
        }
      });
    });
  })(req, res, next);
});

/* POST Register User (Returns JSON for Angular) */
router.post('/register', async (req, res, next) => {
  try {
    let newUser = new User({
      username: req.body.username,
      email: req.body.email,
      displayName: req.body.displayName
    });

    await User.register(newUser, req.body.password);

    return res.status(201).json({
      success: true,
      message: 'Registration successful'
    });
  } catch (err) {
    console.log('Error inserting the new User:', err);
    if (err.name === 'UserExistsError') {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }
    return res.status(500).json({ success: false, message: 'Registration error' });
  }
});

/* GET Logout User (Returns JSON for Angular) */
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    return res.status(200).json({ success: true, message: 'Logged out successfully' });
  });
});

module.exports = router;
