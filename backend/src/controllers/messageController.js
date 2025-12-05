const Message = require('../models/Message');
const sendSMS = require('../utils/sendSMS');

// POST /api/messages/send
exports.sendMessage = async (req, res) => {
  try {
    const { from, to, body } = req.body;

    if (!from || !to || !body) {
      return res.status(400).json({ error: 'from, to and body are required' });
    }

    // Send SMS via Twilio
    const sms = await sendSMS(from, to, body);

    // Save message to DB
    const savedMessage = await Message.create({
      from,
      to,
      body,
      status: sms.status || 'sent',
      sid: sms.sid   // <-- Updated to match schema
    });

    return res.status(201).json({
      success: true,
      message: 'SMS sent successfully',
      data: savedMessage
    });

  } catch (err) {
    console.error('sendMessage error:', err);
    res.status(500).json({ error: err.message });
  }
};


// GET /api/messages/all
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error('getMessages error:', err);
    res.status(500).json({ error: err.message });
  }
};
