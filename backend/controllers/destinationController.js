cat > controllers/destinationController.js << 'EOF'
const Destination = require('../models/Destination');

exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json(destinations);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) return res.status(404).json({ msg: 'Not found' });
    res.status(200).json(destination);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.createDestination = async (req, res) => {
  try {
    const destination = new Destination(req.body);
    await destination.save();
    res.status(201).json(destination);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!destination) return res.status(404).json({ msg: 'Not found' });
    res.status(200).json(destination);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.deleteDestination = async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.status(200).json({ msg: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
};
EOF