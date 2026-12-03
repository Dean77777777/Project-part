let express = require('express');
let router = express.Router();
let Item = require('../models/items');

function requireAuth(req,res,next){
    if(!req.isAuthenticated())
    {
        return res.redirect('/login');
    }
    next();
}

let mongoose = require('mongoose');

// it is going to display all the lost items from Mongodb and sends them to your list.ejs page.
router.get('/', async (req, res, next) => {
    try {
        const Itemlist = await Item.find();
        res.render('list', {
            title: 'Lost Items',
            displayName: req.user ? req.user.displayName:'',
            Itemlist: Itemlist
        });
    } catch (err) {
        console.log(err);
    }
});

//create lost item logs
//Passing "requireAuth" as a middleware function to the route handler for the GET request to "/create" ensures that only authenticated users can access the page for reporting lost items. If a user is not authenticated, they will be redirected to the login page. This helps protect the route and ensures that only logged-in users can create new lost item reports.
//Check README for citation for passing requireAuth
router.get('/create', requireAuth, async(req, res, next)=>{
    try{
        res.render('create', {
            title: 'Report Lost Item',
            displayName: req.user ? req.user.displayName:''
        });
    }
    catch(err){
        console.error(err);
    }
})



// Create a new lost item
router.post('/create', requireAuth, async (req, res, next) => {
    try {
        await Item.create({
            reportedBy: req.body.reportedBy,
            itemName: req.body.itemName,
            description: req.body.description,
            lastSeen: req.body.lastSeen,
            date: req.body.date,
            contact: req.body.contact
        });

        res.redirect('/items');
    } catch (err) {
        console.log(err);
    }
});
// deletes item if delete is clicked
router.get('/delete/:id', requireAuth, async(req,res,next)=>{
    try{
        let id= req.params.id;
        Item.deleteOne({_id:id}).then(()=>{
            res.redirect('/items')
        })
    }
    catch(err){
        console.error(err);
        res.render('/items', {
            title: 'Items',
            Itemlist: [],
            error: 'Error on server'
        })
    }
});
// edit function 
router.get('/edit/:id', requireAuth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        res.render('edit', {
            title: 'Edit Lost Item',
            displayName: req.user ? req.user.displayName:'',
            item: item
        });
    }
    catch(err){
        console.log(err);
    }
});


router.post('/edit/:id', requireAuth, async (req, res) => {
    try {

        await Item.findByIdAndUpdate(req.params.id, {
            reportedBy: req.body.reportedBy,
            itemName: req.body.itemName,
            description: req.body.description,
            lastSeen: req.body.lastSeen,
            date: req.body.date,
            contact: req.body.contact
        });

        res.redirect('/items');
    }
    catch(err){
        console.log(err);
    }
});
module.exports = router;

      
