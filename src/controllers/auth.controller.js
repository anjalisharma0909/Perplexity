import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';
import { sendEmail } from "../services/mail.service.js";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not configured');
      return res.status(500).json({
        message: 'Server authentication configuration is missing',
      });
    }

    const existingUser = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Username or email already exists',
      });
    }

    const user = await userModel.create({ username, email, password });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' },
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    try {
      await sendEmail({
        to: email,
        subject: "Welcome to Perplexity!",
        text: `Hi ${username}, \n\nThank you for registering at Perplexity. We're excited to have you on board!\n\nBest regards,\nThe Perplexity Team`,
        html: `<div><h2>Welcome to Perplexity, ${username}!</h2><p>Hi ${username},</p><p>Thank you for registering at Perplexity. We're excited to have you on board!</p><p>We're glad to have you as part of our community.</p><br><p>Best regards,</p><strong>The Perplexity Team</strong></div>`
      });
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
    }

    return res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Username or email already exists',
      });
    }

    console.error('Registration failed:', error);
    return res.status(500).json({
      message: 'Registration failed',
    });
  }
}
