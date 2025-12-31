// Vercel Serverless Function for API endpoints
const nodemailer = require('nodemailer');

// Load config
const config = require('../config.json');
const colors = config.customisationDefaults.colorOptions || [];

// Mock data
const patches = ['patch-image1.png', 'patch-image2.png', 'patch-image3.png', 'patch-image4.png', 'patch-image5.png'];
const cliparts = ['clipart-image1.png', 'clipart-image2.png', 'clipart-image3.png', 'clipart-image4.png', 'clipart-image5.png', 'clipart-image6.png', 'clipart-image7.png'];

// Email configuration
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
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Parse query parameters
  const { api } = req.query;

  // Handle GET requests
  if (req.method === 'GET') {
    if (api === 'getColors') {
      return res.status(200).json(colors);
    }

    if (api === 'getPatches') {
      return res.status(200).json(patches);
    }

    if (api === 'getArtWorks') {
      return res.status(200).json(cliparts);
    }

    return res.status(404).json({ error: 'Unknown API endpoint' });
  }

  // If not GET, return method not allowed
  return res.status(405).json({ error: 'Method not allowed' });
};
