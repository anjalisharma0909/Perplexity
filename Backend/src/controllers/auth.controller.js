import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';
import { sendEmail } from '../services/mail.service.js';

/**
 * @desc Register a new user
 * @route POST api/auth/register
 * @access public
 * @body { username, email, password}
 */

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

    const user = await userModel.create({
      username,
      email,
      password,
      verified: false,
    });

    const emailVerificationToken = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    try {
      await sendEmail({
        to: email,
        subject: "Welcome to Perplexity!",
        text: `Hi ${username},\n\nThank you for registering at Perplexity. We're excited to have you on board!\n\nPlease verify your email by clicking this link:\nhttp://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}\n\nIf you did not create an account, please ignore this email.\n\nBest regards,\nThe Perplexity Team`,
        html: `<div><h2>Welcome to Perplexity, ${username}!</h2><p>Hi ${username},</p><p>Thank you for registering at <strong>Perplexity</strong>. We're excited to have you on board!</p><p>Please verify your email address by clicking the link below:</p><a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a><p>If you did not create an account, please ignore this email.</p><p>Best regards,<br><strong>The Perplexity Team</strong></p></div>`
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

/**
 * @desc Login user and return JWT token
 * @route POST /api/auth/login
 * @access public
 * @body { email, password}
 */
export async function login(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select('+password');
  

  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password",
      success: false,
      err: "User not found"
    });
  }

  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return res.status(400).json({
      message: "Invalid email or password",
      success: false,
      err: "Incorrect password"
    });
  }

  if (!user.verified) {
    return res.status(400).json({
      message: "Please verify your email before logging in",
      success: false,
      err: "Email not verified"
    });
  }

  const token = jwt.sign({
    id: user._id,
    username: user.username,
    email: user.email
  }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.cookie("token", token);

  res.status(200).json({
    message: "Login Successful",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  });
}


/**
 * @desc verify users email addresss 
 * @route GET api/auth/verify-email
 * @access public
 * @query { token } 
 */

/**
 * @route GET /api/auth/get-me
 * @desc Get current logged in users details
 * @access private
 */
export async function getMe(req, res){
  const userId = req.user.id;
   
  const user = await userModel.findById(userId).select("-password");

  if(!user){
    return res.status(404).json({
      message: "user not found",
      success: false,
      err: "user not found"
    })
  }

  res.status(200).json({
    message: " user details fetched successfully",
    success: true,
    user
  })
}


export async function verifyEmail(req, res) {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).send('Verification token is required');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findOne({
      email: decoded.email,
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid token",
        success: false,
        err: "User not found",
      });
    }

    if (user.verified) {
      return res.send('<h1>Email already verified</h1>');
    }

    user.verified = true;

    await user.save();

    return res.send(`
      <h1>Email verified successfully!</h1>
      <p>Your email has been verified. You can now log in to your account.</p>
    `);

  } catch (error) {
    console.error('Email verification failed:', error);

    return res.status(400).send(`
      <h1>Verification failed</h1>
      <p>Invalid or expired verification link.</p>
    `);
  }
}
