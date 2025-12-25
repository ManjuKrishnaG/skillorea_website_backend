// const emailTemplate = (name) => {
//   return `
//     <div style="font-family: Arial, sans-serif; padding: 20px;">
//       <img src="https://yourwebsite.com/logo.png" alt="Skillorea Logo" width="150">

//       <h2 style="color: #28015c;">Hello ${name},</h2>

//       <p>Thank you for reaching out! We have received your message and will get back to you shortly.</p>

//       <div style="background: #28015c; color: white; padding: 20px; text-align: center;">
//         <h3>Ready to shine? Let’s begin your success story!</h3>
//         <p><strong>Best Regards,</strong><br>The Skillorea Team</p>

//         <div style="margin-top: 10px;">
//           <a href="#"><img src="https://yourwebsite.com/instagram-icon.png" width="30"></a>
//           <a href="#"><img src="https://yourwebsite.com/facebook-icon.png" width="30"></a>
//           <a href="#"><img src="https://yourwebsite.com/x-icon.png" width="30"></a>
//           <a href="#"><img src="https://yourwebsite.com/linkedin-icon.png" width="30"></a>
//         </div>
//       </div>
//     </div>
//   `;
// };

// module.exports = emailTemplate;


const emailTemplate = (name, isAdmin = false, enquiryDetails = {}) => {
  const { email, phone, message } = enquiryDetails;

  const adminContent = `
    <h2 style="color: #28015c;">New OnCall Enquiry from ${name}</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong><br>${message}</p>
  `;

  const userContent = `
    <h2 style="color: #28015c;">Hello ${name},</h2>
    <p>Thank you for reaching out! We have received your enquiry and will get back to you shortly.</p>
  `;

  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      
      <img src="https://skillorea.com/logotagline.png" alt="Skillorea Logo" width="150">
      
      ${isAdmin ? adminContent : userContent}

      <div style="background: #28015c; color: white; padding: 20px; text-align: center;">
        <h3>Ready to shine? Let’s begin your success story!</h3>
        <p><strong>Best Regards,</strong><br>The Skillorea Team</p>
        <p>
          <a href="https://www.instagram.com/ktigcbe_/" target="_blank" style="text-decoration: none; margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram.png" alt="Instagram" width="25">
          </a>
          <a href="https://www.facebook.com/ktigcbe" target="_blank" style="text-decoration: none; margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/facebook.png" alt="Facebook" width="25">
          </a>
          <a href="https://x.com/ktigcbe" target="_blank" style="text-decoration: none; margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/x.png" alt="Twitter" width="25">
          </a>
          <a href="https://www.linkedin.com/company/ktig/?viewAsMember=true" target="_blank" style="text-decoration: none; margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" alt="LinkedIn" width="25">
          </a>
          
        </p>

        
      </div>
    </div>
  `;
};

module.exports = emailTemplate;

