import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();
const transporter = nodemailer.createTransport({
  
  service: 'gmail',
  auth: {
    user: 'maddulavenkatasurendrakumar@gmail.com',
    pass: 'hibp tsjt fzxh duqg',
  },
});

const mailObj = async (data) => {
  const mailOptions = {
    from: process.env.FROM_MAIL || 'maddulavenkatasurendrakumar@gmail.com',
    to: data.mailto,
    subject: data.subject,
    text: data.content,
    html: data.html || ""
  };

  if (data.attachmentPath) {
    mailOptions.attachments = [
      {
        filename: data.attachmentName || 'attachment',
        path: data.attachmentPath,
      },
    ];
  }

  return mailOptions;
};

export { transporter, mailObj };


// hibp tsjt fzxh duqg (email password)