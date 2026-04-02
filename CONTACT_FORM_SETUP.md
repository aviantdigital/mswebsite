# Contact Form Setup with Zapier

This document explains how to set up the contact form to work with Zapier.

## Overview

The contact form on the website sends data to a Zapier webhook, which can then trigger various actions such as:
- Sending email notifications
- Adding entries to a spreadsheet
- Creating tasks in project management tools
- And more...

## Setup Instructions

### 1. Create a Zapier Account

If you don't already have one, sign up for a Zapier account at [zapier.com](https://zapier.com).

### 2. Create a Webhook Zap

1. Log in to your Zapier account
2. Click "Create Zap"
3. Search for and select "Webhooks by Zapier" as the trigger app
4. Choose "Catch Hook" as the trigger event
5. Click "Continue"
6. Skip the "Set up trigger" step (no custom fields needed) and click "Continue"
7. Copy the webhook URL provided by Zapier

### 3. Configure the Website

1. Create a `.env.local` file in the root of the project (if it doesn't exist already)
2. Add the following line to the file, replacing `your-webhook-url-here` with the URL you copied from Zapier:
   ```
   ZAPIER_WEBHOOK_URL=your-webhook-url-here
   ```
3. Restart the development server if it's running

### 4. Test the Form

1. Fill out the contact form on the website
2. Submit the form
3. Check in Zapier that the data was received correctly

### 5. Set Up Zapier Actions

Now that Zapier is receiving the form data, you can set up various actions:

1. In your Zap, click "Continue" after testing the webhook
2. Choose an app for the action (e.g., Gmail, Google Sheets, Trello)
3. Select an action event (e.g., "Send Email", "Create Spreadsheet Row")
4. Configure the action with the data from the webhook
5. Test the action
6. Turn on your Zap

## Form Data Structure

The contact form sends the following data to Zapier:

| Field | Description |
|-------|-------------|
| firstName | First name of the contact |
| lastName | Last name of the contact |
| email | Email address |
| phone | Phone number (optional) |
| projectType | Type of project (residential, commercial, custom) |
| message | The message content |
| submittedAt | Timestamp of when the form was submitted |

## Troubleshooting

- **Form submissions not reaching Zapier**: Check that the webhook URL in `.env.local` is correct
- **Error messages when submitting**: Check the browser console for more detailed error information
- **Zapier receiving data but actions not working**: Review the field mappings in your Zap

## Security Considerations

- The webhook URL is stored in an environment variable to keep it secure
- Server-side validation is implemented to ensure data integrity
- All form submissions are processed through a secure API route 