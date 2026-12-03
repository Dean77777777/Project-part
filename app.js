//require .env configuration
//Loads content from .env, which currently stores the MONGODB connection string
require('dotenv').config();
const mongoose = require('mongoose'); 

//Adapted from stack overflow, see README for details/link
//Connects to the MongoDB cluster using the connection string in .env
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
    console.log('MongoDB Connected');
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB Error:", err);
});


let passport = require('passport');
let passportLocal = require('passport-local');
let cors = require('cors');
let localStrategy = passportLocal.Strategy;
let session = require('express-session');
let flash=require('connect-flash');

let userModel = require('./models/user');
let User = userModel.User;



var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// use cors???


// serialize and deserialize the user information
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(User.createStrategy());

app.use(session({
  secret: "Somesecret", 
  saveUninitialized: false,
  resave:false
}))

// initialize the passport
app.use(passport.initialize());
app.use(passport.session());

// initialize flash
app.use(flash());

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// bootstrap
app.use(express.static(path.join(__dirname, 'node_modules')));

var itemsRouter = require('./routes/items');
app.use('/', indexRouter);
app.use('/items', itemsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
