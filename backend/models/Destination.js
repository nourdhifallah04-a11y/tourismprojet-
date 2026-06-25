const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Veuillez ajouter un titre'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Veuillez ajouter un pays'],
      default: 'Tunisie',
    },
    description: {
      type: String,
      required: [true, 'Veuillez ajouter une description'],
    },
    image: {
      type: String,
      required: [true, 'Veuillez ajouter une image'],
    },
    price: {
      type: Number,
      required: [true, 'Veuillez ajouter un prix'],
    },
    reviews: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4.5,
    },
    tag: {
      type: String,
      enum: ['Best Offers', 'Straight Tour', '4 Night Tour', 'Luxury', 'Family'],
      default: 'Best Offers',
    },
    duration: {
      type: String,
      default: '3 jours',
    },
    included: [String],
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Destination', DestinationSchema);