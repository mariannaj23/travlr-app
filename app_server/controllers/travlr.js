const Trip = require('../models/trip');

const travel = async (req, res) => {
  try {
    const trips = await Trip.find().lean();

    res.render('travel', {
      title: 'Travlr Getaways',
      trips
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error');
  }
};

module.exports = {
  travel
};
