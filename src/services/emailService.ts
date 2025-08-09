import nodemailer from 'nodemailer';
import { Logger } from '../logger';

class EmailService {
  private transporter: nodemailer.Transporter;
  private logger: Logger;

  constructor(logger: Logger) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.example.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: 'username',
        pass: 'password',
      },
    });
    this.logger = logger;
  }

  async sendEmail(to: string, subject: string, text: string) {
    try {
      const info = await this.transporter.sendMail({
        from: 'no-reply@example.com',
        to,
        subject,
        text,
      });
      this.logger.info('Email sent', info);
    } catch (error) {
      this.logger.error('Failed to send email', error);
      throw new Error('Email sending error');
    }
  }
}

export { EmailService };