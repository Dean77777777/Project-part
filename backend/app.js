// Loads content from .env, which stores the MONGODB_URI connection string
require('dotenv').config();
const mongoose = require('mongoose');

// Connects to the MongoDB Atlas cluster
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log('MongoDB Connected');
});

mongoose.connection.on('error', (err) => {
  console.log('MongoDB Error:', err);
});

let passport = require('passport');
let passportLocal = require('passport-local');
let cors = require('cors');
let localStrategy = passportLocal.Strategy;
let session = require('express-session');
let flash = require('connect-flash');

let userModel = require('./models/user');
let User = userModel.User;

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./backend/routes/index');
var usersRouter = require('./backend/routes/users');
var itemsRouter = require('./backend/routes/items');

var app = express();

// Trust Render's HTTPS proxy so session cookies work across domains
app.set('trust proxy', 1);

// Allow Angular frontend to connect with credentials (cookies/sessions)
// Later, add your deployed AWS/Vercel/Render frontend URL to this array as well!
app.use(cors({
  origin: ['http://localhost:4200'],
  credentials: true
}));

// Serialize and deserialize user information for Passport
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(User.createStrategy());

// Configure Express session for cross-site cloud deployment
app.use(session({
  secret: 'Somesecret',
  saveUninitialized: false,
  resave: false,
  cookie: {
    sameSite: 'none',
    secure: true
  }
}));

// Initialize Passport and Flash
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'node_modules')));

// Mount API routes
app.use('/', indexRouter);
app.use('/items', itemsRouter);

// Catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// JSON Error Handler (replaces res.render('error') for Angular API)
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    success: false,
    message: err.message
  });
});

app.use(cors({
  origin: [
    'https://backend-1-xs0e.onrender.com',
    'https://project-part-eta.vercel.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'x-user-id']
  
}));


module.exports = app;
