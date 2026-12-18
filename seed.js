const { MongoClient } = require('mongodb');
require('dotenv').config();

// Sample tour package. Insert only if packages collection is empty.
const packages = [
    {
        title: 'Cox Bazar Sea Beach Tour',
        days: '3',
        nights: '2',
        price: 120,
        besttime: 'November to February',
        places: 'Cox Bazar, Himchari, Inani Beach',
        attraction: 'World longest sea beach, sunset view',
        theme: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900',
        overview: 'Enjoy the world longest natural sea beach with hotel stay, beach walk and sunset view.',
        highlights: 'Sea beach, Himchari waterfall, Inani coral beach'
    },
    {
        title: 'Saint Martin Island Tour',
        days: '4',
        nights: '3',
        price: 180,
        besttime: 'November to February',
        places: 'Teknaf, Saint Martin, Chera Dwip',
        attraction: 'Coral island, clear blue water',
        theme: 'https://images.unsplash.com/photo-1559494007-9f58434149ca?w=900',
        overview: 'Visit the only coral island of Bangladesh with ship journey and beach resort stay.',
        highlights: 'Coral island, Chera Dwip, fresh sea food'
    },
    {
        title: 'Sajek Valley Tour',
        days: '3',
        nights: '2',
        price: 110,
        besttime: 'September to March',
        places: 'Khagrachhari, Sajek Valley',
        attraction: 'Cloud view from hill top',
        theme: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900',
        overview: 'See sea of cloud from Sajek Valley hill top with cottage stay.',
        highlights: 'Cloud view, hill road journey, tribal village'
    },
    {
        title: 'Sundarbans Mangrove Tour',
        days: '3',
        nights: '2',
        price: 200,
        besttime: 'November to February',
        places: 'Khulna, Sundarbans, Kotka',
        attraction: 'Mangrove forest, Royal Bengal Tiger area',
        theme: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900',
        overview: 'Boat tour inside the largest mangrove forest of the world.',
        highlights: 'Mangrove forest, river cruise, wildlife'
    },
    {
        title: 'Sreemangal Tea Garden Tour',
        days: '2',
        nights: '1',
        price: 80,
        besttime: 'All year',
        places: 'Sreemangal, Lawachara Forest',
        attraction: 'Tea garden, seven layer tea',
        theme: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=900',
        overview: 'Walk in green tea garden and taste famous seven layer tea.',
        highlights: 'Tea garden, Lawachara rain forest, seven layer tea'
    },
    {
        title: 'Bandarban Hill Tour',
        days: '4',
        nights: '3',
        price: 160,
        besttime: 'October to March',
        places: 'Bandarban, Nilgiri, Boga Lake',
        attraction: 'Hill view, waterfall, lake',
        theme: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900',
        overview: 'Hill tour with Nilgiri cloud view, Boga Lake and waterfall.',
        highlights: 'Nilgiri, Boga Lake, Nafakhum waterfall'
    }
];

const seed = async () => {
    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    const packagesCollection = client.db('herotravel').collection('packages');
    const total = await packagesCollection.countDocuments();
    if (total === 0) {
        await packagesCollection.insertMany(packages);
        console.log('Sample package added');
    } else {
        console.log('Package already have, nothing added');
    }
    await client.close();
};
seed().catch(console.dir);
