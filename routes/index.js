
let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let userModel = require('../models/user');
let User = userModel.User;

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'Home', 
    displayName: req.user ? req.user.displayName:''
  });
});

router.get('/home', function(req, res, next) {
  res.render('index', { title: 'Home', displayName: req.user ? req.user.displayName:'' });
});

router.get('/login',(req,res,next) => {
    if(!req.user)
    {
        res.render('Auth/login',{
            title:'Login',
            displayName: req.user ? req.user.displayName:'',
            message: req.flash('loginMessage'),
            displayName: req.user ? req.user.displayName:''
        })
    }
    else
    {
        return res.redirect('/');
    }
})
router.post('/login', (req,res,next)=>{
  passport.authenticate('local',(err,user,info)=>{
    if(err){
      return next(err);
    }
    if(!user)
    {
      req.flash('loginMessage','AuthenticationError');
      return res.redirect('/login');
    }
    req.login(user,(err)=>{
      if(err){
      return next(err);
    }
    return res.redirect('/items')
    });
  })(req,res,next)
})

/* register User */
router.get('/register',(req,res,next) => {
    if(!req.user)
    {
        res.render('Auth/register',{
            title:'Register',
            displayName: req.user ? req.user.displayName:'',
            message: req.flash('registerMessage'),
            displayName: req.user ? req.user.displayName:''
        })
    }
    else
    {
        return res.redirect('/');
    }
})
/* Register post operation */
router.post('/register',async(req,res,next)=>{
  try{
    let newUser = new User({
    username: req.body.username,
    //password: req.body.password,
    email:req.body.email,
    displayName:req.body.displayName
    });
    await User.register(newUser, req.body.password);
    req.flash('registerMessage','Registration Successful');
    return res.redirect('/items');
  }
  catch(err){
    console.log('Error inserting the new User: ', err);
    if(err.name==="UserExistsError")
    {
      req.flash('registerMessage','User already exist');      
    }
    else
    {
      req.flash('registerMessage','Registration Error'); 
    }
    return res.redirect('/register');
  }
})
/* logout */
router.get('/logout',(req,res,next)=>{
  req.logout((err)=>{
    if(err)
    {
      return next(err);
    }
  })
  res.redirect('/');
})


module.exports = router;
