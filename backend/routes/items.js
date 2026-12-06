let express = require('express');
let router = express.Router();
let Item = require('../../models/items');

// Middleware to check if user is logged in before allowing Create, Edit, or Delete
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        // Send 401 JSON error instead of redirecting to an EJS login page
        return res.status(401).json({ success: false, message: 'Unauthorized: Please log in' });
    }
    next();
}

// 1. GET all lost items from MongoDB and send them as JSON to Angular
router.get('/', async (req, res, next) => {
    try {
        const Itemlist = await Item.find();
        return res.status(200).json(Itemlist);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: err.message });
    }
});

// 2. POST create a new lost item in MongoDB (Protected)
router.post('/create', requireAuth, async (req, res, next) => {
    try {
        const newItem = await Item.create({
            reportedBy: req.body.reportedBy,
            itemName: req.body.itemName,
            description: req.body.description,
            lastSeen: req.body.lastSeen,
            date: req.body.date,
            contact: req.body.contact
        });

        return res.status(201).json({ success: true, item: newItem });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: err.message });
    }
});

// 3. DELETE an item when the "Found" button is clicked (Protected)
router.delete('/delete/:id', requireAuth, async (req, res, next) => {
    try {
        let id = req.params.id;
        await Item.deleteOne({ _id: id });
        return res.status(200).json({ success: true, message: 'Item deleted' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: err.message });
    }
});

// 4. GET a single item by ID so Angular can pre-fill the Edit form (Protected)
router.get('/edit/:id', requireAuth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        return res.status(200).json(item);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: err.message });
    }
});

// 5. PUT update an existing item in MongoDB (Protected)
router.put('/edit/:id', requireAuth, async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            {
                reportedBy: req.body.reportedBy,
                itemName: req.body.itemName,
                description: req.body.description,
                lastSeen: req.body.lastSeen,
                date: req.body.date,
                contact: req.body.contact
            },
            { new: true }
        );

        return res.status(200).json({ success: true, item: updatedItem });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
