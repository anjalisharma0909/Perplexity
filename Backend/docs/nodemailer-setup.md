# Nodemailer

This documentation explains how to set up and use Nodemailer in a Node.js application with Gmail OAuth2 authentication. It includes generating Client ID and Client Secret from Google Cloud Console, creating a Refresh Token using OAuth 2.0 Playground, and configuring Nodemailer to send emails.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- A Google account to generate OAuth2 credentials (`ClientID` and `ClientSecret`).
- Access to the [Google Cloud Console](https://console.cloud.google.com/) to create OAuth2 credentials.
- Basic knowledge of JavaScript and Node.js.

## Getting OAuth2 Credentials

### 1. Go to the Google Cloud Console:

- Navigate to the [Google Cloud Console](https://console.cloud.google.com/).
- Create a new project or select an existing project.
- Open the project dashboard.

### 2. Enable Gmail API:

- Go to **APIs & Services**.
- Open the **Library** section.
- Search for **Gmail API**.
- Select Gmail API and click **Enable**.

### 3. Configure OAuth Consent Screen:

- Open **Google Auth Platform**.
- Configure your application information.
- Add your application name and support email.
- Configure the required audience.
- If the application is in Testing mode, add your Gmail account as a test user.

### 4. Create OAuth2 Credentials:

- Go to the **Clients** section under Google Auth Platform.
- Click on **Create Client**.
- Select the appropriate application type.
- Add the following redirect URI:

  `https://developers.google.com/oauthplayground`

- Click Create.
- After creating the credentials, copy your `ClientID` and `ClientSecret`.

**Note:** Keep your OAuth2 credentials private. Never share them publicly.

## Generating the Refresh Token Using OAuth 2.0 Playground

### 1. Access OAuth 2.0 Playground:

- Open the [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) in your browser.

### 2. Configure OAuth 2.0 Playground:

- In the top-right corner, click the gear icon (settings).
- Enable **Use your own OAuth credentials**.
- Enter your `ClientID` and `ClientSecret` obtained from Google Cloud Console.
- Set the access type to `Offline` if available.

### 3. Select Scopes:

- In Step 1, select the appropriate scope for Gmail.
- Use the following scope:

```text
https://mail.google.com/
```

This scope allows the application to access Gmail for sending emails.

### 4. Authorize APIs:

- Click **Authorize APIs**.
- Sign in using your Google account.
- Grant the requested permissions.

### 5. Exchange Authorization Code for Tokens:

- After authorization, you will be redirected to OAuth 2.0 Playground.
- Click **Exchange authorization code for tokens**.
- Google will generate an Access Token and a Refresh Token.

### 6. Copy Refresh Token:

- Find the Refresh Token in the Step 2 response.
- Copy it and store it securely.
- Use this token in your `.env` file.

**Note:** Refresh Tokens are sensitive credentials. Never commit them to GitHub.

## Installation

### 1. Initialize a Node.js Project:

```bash
npm init -y
```

### 2. Install Nodemailer:

```bash
npm install nodemailer
```

### 3. Install dotenv:

```bash
npm install dotenv
```

The `dotenv` package loads environment variables from a `.env` file into `process.env`.

## Configuration

### 1. Create a `.env` File

Create a `.env` file in the root directory of your project to securely store OAuth2 credentials.

```env
GOOGLE_USER=your-email@gmail.com
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REFRESH_TOKEN=your-refresh-token
```

Replace the placeholder values with your actual credentials.

### 2. Set Up Nodemailer with OAuth2

Create a new file named `mail.service.js` inside your services folder.

Configure the Nodemailer transporter:

```javascript
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});
```

**Explanation:**

- `createTransport()` creates an email transporter.
- `service: "gmail"` specifies Gmail as the email service.
- `type: "OAuth2"` specifies OAuth2 authentication.
- `user` specifies the Gmail account used to send emails.
- `clientId` identifies the Google application.
- `clientSecret` authenticates the OAuth2 client.
- `refreshToken` allows Nodemailer to obtain a new access token when required.

### 3. Verify the Email Transporter

Use `transporter.verify()` to check whether the email transporter configuration is ready.

```javascript
transporter.verify()
  .then(() => {
    console.log("Email transporter is ready to send emails");
  })
  .catch((error) => {
    console.error("Email transporter verification failed:", error);
  });
```

If the configuration is correct, the terminal will display:

```text
Email transporter is ready to send emails
```

### 4. Create a Function to Send Emails

Create an asynchronous function to send emails using Nodemailer.

```javascript
export async function sendEmail({ to, subject, html, text }) {
  const mailOptions = {
    from: process.env.GOOGLE_USER,
    to,
    subject,
    html,
    text,
  };

  const info = await transporter.sendMail(mailOptions);

  console.log("Email sent:", info.messageId);

  return info;
}
```

**Explanation:**

- `to`: Receiver's email address.
- `subject`: Subject of the email.
- `html`: HTML content of the email.
- `text`: Plain text content of the email.
- `sendMail()`: Sends the email using the configured transporter.
- `messageId`: Unique identifier of the sent email.

### 5. Complete Mail Service Code

The complete `mail.service.js` file:

```javascript
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
});

transporter.verify()
  .then(() => {
    console.log("Email transporter is ready to send emails");
  })
  .catch((error) => {
    console.error("Email transporter verification failed:", error);
  });

export async function sendEmail({ to, subject, html, text }) {
  const mailOptions = {
    from: process.env.GOOGLE_USER,
    to,
    subject,
    html,
    text,
  };

  const info = await transporter.sendMail(mailOptions);

  console.log("Email sent:", info.messageId);

  return info;
}
```

## Using Nodemailer in the Application

### 1. Import the Email Function

Import `sendEmail` into your controller.

```javascript
import { sendEmail } from "../services/mail.service.js";
```

### 2. Send a Welcome Email After Registration

After successfully creating a user, call the email function.

```javascript
await sendEmail({
  to: email,
  subject: "Welcome to Perplexity!",
  text: `Hi ${username}, thank you for registering at Perplexity!`,
  html: `
    <div>
      <h2>Welcome to Perplexity, ${username}!</h2>
      <p>Thank you for registering at Perplexity.</p>
      <p>We're excited to have you on board!</p>
      <br>
      <p>Best regards,</p>
      <strong>The Perplexity Team</strong>
    </div>
  `,
});
```

**How it works:**

1. A user submits the registration form.
2. The backend validates the user information.
3. The user is saved in MongoDB.
4. The controller calls the `sendEmail()` function.
5. Nodemailer authenticates with Gmail using OAuth2.
6. A welcome email is sent to the registered email address.

**Note:** Handle email failures separately so that a temporary email service issue does not unnecessarily fail an otherwise successful registration.

## Running the Application

To start your Node.js application, run:

```bash
node server.js
```

Or, if you have configured a start script:

```bash
npm start
```

If everything is configured correctly, you should see:

```text
MongoDB connected successfully
Email transporter is ready to send emails
Server running on port 3000
```

After registering a new user, check the recipient's inbox for the welcome email.

## Testing the Email Functionality Using Postman

1. Open Postman.
2. Create a new POST request.
3. Enter your registration API endpoint:

   `http://localhost:3000/api/auth/register`

4. Select **Body → raw → JSON**.
5. Enter the registration details:

```json
{
  "username": "testuser",
  "email": "recipient@example.com",
  "password": "Test12345"
}
```

6. Click **Send**.
7. Check the API response and server terminal.
8. Open the recipient's inbox to verify the welcome email.

## Troubleshooting

### 1. Invalid Credentials Error

- Verify your `ClientID` and `ClientSecret`.
- Check whether the Refresh Token is correct.
- Ensure the credentials belong to the correct Google Cloud project.

### 2. Missing Credentials Error

- Check whether all required environment variables are defined.
- Verify the variable names in your `.env` file.
- Ensure dotenv is loaded before accessing environment variables.

### 3. Invalid Grant Error

- Check whether the Refresh Token is valid.
- Verify that the OAuth2 credentials match.
- Generate a new Refresh Token if necessary.
- Check whether the Google account has granted the required permissions.

### 4. Email Not Sent

- Verify the transporter configuration.
- Check Gmail API access.
- Check the recipient's email address.
- Review the server terminal for error messages.

## Security Best Practices

- Never upload `.env` files to GitHub.
- Never expose your Client Secret or Refresh Token.
- Use environment variables to store sensitive credentials.
- Add `.env` and `node_modules/` to `.gitignore`.
- Handle email errors using `try...