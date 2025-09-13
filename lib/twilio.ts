import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export interface CallOptions {
  to: string;
  eventTitle: string;
  eventTime: string;
}

export async function makeReminderCall(options: CallOptions): Promise<boolean> {
  try {
    const twiml = `
      <Response>
        <Say voice="alice">
          Hello! This is your calendar reminder. You have an upcoming event: ${options.eventTitle} at ${options.eventTime}. 
          Have a great day!
        </Say>
      </Response>
    `;

    const call = await client.calls.create({
      twiml,
      to: options.to,
      from: process.env.TWILIO_PHONE_NUMBER!,
    });

    console.log(`Call initiated with SID: ${call.sid}`);
    return true;
  } catch (error) {
    console.error('Twilio call error:', error);
    return false;
  }
}

export async function testCall(phoneNumber: string): Promise<boolean> {
  try {
    const twiml = `
      <Response>
        <Say voice="alice">
          This is a test call from your calendar reminder system. If you can hear this, your phone number has been successfully configured!
        </Say>
      </Response>
    `;

    const call = await client.calls.create({
      twiml,
      to: phoneNumber,
      from: process.env.TWILIO_PHONE_NUMBER!,
    });

    console.log(`Test call initiated with SID: ${call.sid}`);
    return true;
  } catch (error) {
    console.error('Twilio test call error:', error);
    return false;
  }
}
