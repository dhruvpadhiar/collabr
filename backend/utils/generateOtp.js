/**
 * Generate a random 6-digit OTP code.
 * In production, replace the console.log with a real SMS/email provider.
 */
export const generateOtp = () => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  return otp;
};

/**
 * Placeholder "send" — just logs to console.
 * Swap this out for Twilio / SendGrid / etc. later.
 */
export const sendOtp = (identifier, otp) => {
  console.log(`\n========================================`);
  console.log(`  OTP for ${identifier}: ${otp}`);
  console.log(`========================================\n`);
};
