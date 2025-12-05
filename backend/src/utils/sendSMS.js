const twilio = require('twilio');


const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;


if (!accountSid || !authToken) {
console.warn('Twilio credentials missing in .env');
}


const client = twilio(accountSid, authToken);


async function sendSMS(from, to, body) {
// `from` should be a verified Twilio number or your Twilio purchase
return client.messages.create({
body,
from,
to
});
}


module.exports = sendSMS;