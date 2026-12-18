const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();
const express = require('express');
const app = express();
const router = express.Router();
const cors = require('cors');
// Middleware
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4000;

// MongoDB connection. One connection is reused for all request.
let packagesCollection;
let bookingCollection;
let dbPromise;
const connectDB = () => {
    if (!dbPromise) {
        dbPromise = (async () => {
            const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
            await client.connect();
            packagesCollection = client.db('herotravel').collection('packages');
            bookingCollection = client.db('herotravel').collection('bookings');
        })();
    }
    return dbPromise;
};

router.get('/', (req, res) => {
    res.send('Welcome Hero Travel App');
});

// Database check before all route
router.use(async (req, res, next) => {
    if (!process.env.MONGODB_URI) {
        return res.status(503).send({ message: 'Database is not set up yet.' });
    }
    try {
        await connectDB();
        next();
    } catch (error) {
        dbPromise = null;
        res.status(503).send({ message: 'Database connection failed.' });
    }
});

// Get All Packages 
router.get('/packages', async (req, res) => {
    const packages = packagesCollection.find({});
    const result = await packages.toArray();
    res.send(result);
})
// Post New Package 
router.post('/packages', async (req, res) => {
    const tourpackage = req.body;
    const result = await packagesCollection.insertOne(tourpackage);
    res.send(result);
})
// Get Specific Package Information 
router.get('/packages/:tourPackageID', async (req, res) => {
    const packageId = req.params.tourPackageID;
    const query = { _id: new ObjectId(packageId) };
    const result = await packagesCollection.findOne(query);
    res.send(result);
})
// Get Only Title of All packages 
router.get('/titles', async (req, res) => {
    const packages = packagesCollection.find({}).project({ title: 1 });;
    const result = await packages.toArray();
    res.send(result);
})
// Insert New Booking 
router.post('/booking', async (req, res) => {
    const tourpackage = req.body;
    const result = await bookingCollection.insertOne(tourpackage);
    res.send(result);
})
// Get All Booking Information 
router.get('/tours', async (req, res) => {
    const bookings = bookingCollection.find({});
    const result = await bookings.toArray();
    res.send(result);
})
// Get Specific Booking Information By BookingID
router.get('/user/tour', async (req, res) => {
    const bookingId = req.query.bookingid;
    const query = { _id: new ObjectId(bookingId) };
    const packages = await bookingCollection.findOne(query);
    res.send(packages);
})
// Get All List of Booking By User Email 
router.get('/user/bookingshistory', async (req, res) => {
    const email = req.query.q;
    const query = { email };
    const result = await bookingCollection.find(query).toArray();
    res.send(result);
})
router.post('/user/tour', async (req, res) => {
    const packageIds = req.body;
    const query = { packageID: { $in: packageIds } };
    const packages = await bookingCollection.find(query).toArray();
    res.send(packages);
})

// Admin Section 
// Update Booking Status of Specific Booking
// Trigger When Pressed in Cancel or Confirm Button  
router.put('/user/tour/:bookingID', async (req, res) => {
    const bookingId = req.params.bookingID;
    const bookingStatus = req.query.action;
    const filter = { _id: new ObjectId(bookingId) };
    const options = { upsert: false };
    const updateDoc = {
        $set: {
            bookingStatus
        },
    };
    const result = await bookingCollection.updateOne(filter, updateDoc, options);
    res.send(result);
})
// Delete Booking Information having Status Pending or Cancel
router.delete('/user/tour/:bookingID', async (req, res) => {
    const bookingId = req.params.bookingID;
    const query = { _id: new ObjectId(bookingId) };
    const result = await bookingCollection.deleteOne(query);
    res.send(result);
})
// Update Booking Information for both role of User and Admin 
// Role Found by Query Parameter role 
router.put('/user/tour/update/:bookingID', async (req, res) => {
    const bookingId = req.params.bookingID;
    const userRole = req.query.role;
    const updateData = req.body;
    const filter = { _id: new ObjectId(bookingId) };
    const options = { upsert: false };
    let updateDoc;
    // for Admin 
    if (userRole === 'admin') {
        updateDoc = {
            $set: {
                userCountry: updateData.userCountry,
                fullName: updateData.fullName,
                email: updateData.email,
                bookingStatus: updateData.bookingStatus,
                finalPrice: updateData.finalPrice,
                journeyDate: updateData.journeyDate,
                adults: updateData.adults,
                children: updateData.children,
                contactNo: updateData.contactNo,
            },
        };
    }
    // For Normal User 
    else {
        updateDoc = {
            $set: {
                journeyDate: updateData.journeyDate,
                adults: updateData.adults,
                children: updateData.children,
                contactNo: updateData.contactNo,
                message: updateData.message,
            },
        };
    }
    const result = await bookingCollection.updateOne(filter, updateDoc, options);
    res.send(result);
})
// Update Specific Package Information 
router.put('/admin/package/update/:packageID', async (req, res) => {
    const packageId = req.params.packageID;
    const updateData = req.body;
    const filter = { _id: new ObjectId(packageId) };
    const options = { upsert: false };
    const updateDoc = {
        $set: {
            title: updateData.title,
            days: updateData.days,
            nights: updateData.nights,
            price: updateData.price,
            besttime: updateData.besttime,
            places: updateData.places,
            attraction: updateData.attraction,
            theme: updateData.theme,
            overview: updateData.overview,
        },
    };
    const result = await packagesCollection.updateOne(filter, updateDoc, options);
    res.send(result);
})
// Delete Specific Package from admin panel
router.delete('/admin/package/:packageID', async (req, res) => {
    const packageId = req.params.packageID;
    const query = { _id: new ObjectId(packageId) };
    const result = await packagesCollection.deleteOne(query);
    res.send(result);
})
// Delete Specific Booking from admin panel
router.delete('/admin/tour/:bookingID', async (req, res) => {
    const bookingId = req.params.bookingID;
    console.log(bookingId)
    const query = { _id: new ObjectId(bookingId) };
    const packages = await bookingCollection.deleteOne(query);
    res.send(packages);
})

app.use('/.netlify/functions/api', router);
app.use('/api', router);
app.use('/', router);

app.use((error, req, res, next) => {
    if (error.message?.includes('ObjectId') || error.message?.includes('BSON')) {
        return res.send({ status: 401 });
    }
    console.log(error.message);
    res.status(500).send({ message: 'Something went wrong.' });
});

if (require.main === module) {
    app.listen(PORT, () => console.log('Connect'));
}

module.exports = app;
