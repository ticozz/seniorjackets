// Vercel Serverless Function for saving designs
const nodemailer = require('nodemailer');

const RECIPIENT_EMAIL = 't.habib@thinkbots.io';
const EMAIL_CONFIG = {
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
};

let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  try {
    transporter = nodemailer.createTransport(EMAIL_CONFIG);
  } catch (err) {
    console.warn('Email not configured');
  }
}

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const data = req.body;

    console.log('Design submission received:', {
      name: data.userName,
      email: data.userEmail,
      school: data.schoolName
    });

    // Send email if configured
    if (transporter) {
      try {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `design-${timestamp}.json`;

        const mailOptions = {
          from: EMAIL_CONFIG.auth.user,
          to: RECIPIENT_EMAIL,
          subject: `New Jacket Design Order - ${data.schoolName || 'Unknown School'}`,
          html: `
            <h2>New Jacket Design Submission</h2>
            <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
            <hr>
            <h3>Customer Information</h3>
            <ul>
              <li><strong>Name:</strong> ${data.userName || 'N/A'}</li>
              <li><strong>Email:</strong> ${data.userEmail || 'N/A'}</li>
              <li><strong>Mobile:</strong> ${data.userMobile || 'N/A'}</li>
              <li><strong>Country:</strong> ${data.userCountry || 'N/A'}</li>
            </ul>
            <h3>Order Details</h3>
            <ul>
              <li><strong>School Name:</strong> ${data.schoolName || 'N/A'}</li>
              <li><strong>Number of Jackets:</strong> ${data.numberOfJackets || 'N/A'}</li>
            </ul>
            <hr>
            <p><em>Design data is attached as JSON file.</em></p>
          `,
          attachments: [
            {
              filename: filename,
              content: JSON.stringify(data, null, 2),
              contentType: 'application/json'
            }
          ]
        };

        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully to:', RECIPIENT_EMAIL);

        return res.status(200).json({
          status: true,
          message: 'Design saved successfully! We will contact you soon.'
        });
      } catch (emailError) {
        console.error('Email failed:', emailError.message);
        return res.status(200).json({
          status: true,
          message: 'Design saved! (Email delivery pending)'
        });
      }
    } else {
      console.log('Email not configured');
      return res.status(200).json({
        status: true,
        message: 'Design saved successfully!'
      });
    }
  } catch (error) {
    console.error('Error saving design:', error);
    return res.status(500).json({
      status: false,
      message: 'Error saving design: ' + error.message
    });
  }
};
