// const newsletterEmailTemplate = (email, isAdmin = false) => {
//   const adminContent = `
//     <h2 style="color: #28015c;">New Newsletter Subscription</h2>
//     <p><strong>Email:</strong> ${email}</p>
//   `;

//   const userContent = `
//     <h2 style="color: #28015c;">Hello,</h2>
//     <p>Thank you for subscribing to our newsletter! 🎉</p>
//     <p>You’ll now receive updates, news, and insights directly in your inbox.</p>
//   `;

//   return `
//     <div style="font-family: Arial, sans-serif; padding: 20px;">
//       <img src="https://skillorea.com/logotm.png" alt="Skillorea Logo" width="150">

//       ${isAdmin ? adminContent : userContent}

//       <div style="background: #28015c; color: white; padding: 20px; text-align: center; border-radius: 10px;">
//         <h3>Stay connected with us!</h3>
//         <p><strong>Best Regards,</strong><br>The Skillorea Team</p>

//         <p>
//           <a href="https://www.instagram.com/ktigcbe_/" target="_blank" style="margin: 0 5px;">
//             <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram.png" width="25">
//           </a>
//           <a href="https://www.facebook.com/ktigcbe" target="_blank" style="margin: 0 5px;">
//             <img src="https://img.icons8.com/ios-filled/50/ffffff/facebook.png" width="25">
//           </a>
//           <a href="https://x.com/ktigcbe" target="_blank" style="margin: 0 5px;">
//             <img src="https://img.icons8.com/ios-filled/50/ffffff/x.png" width="25">
//           </a>
//           <a href="https://www.linkedin.com/company/ktig" target="_blank" style="margin: 0 5px;">
//             <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" width="25">
//           </a>
//         </p>
//       </div>
//     </div>
//   `;
// };

// module.exports = newsletterEmailTemplate;





const newsletterEmailTemplate = (email, isAdmin = false) => {
  const adminContent = `
    <h2 style="color: #28015c;">New Newsletter Subscription</h2>
    <p><strong>Email:</strong> ${email}</p>
  `;

  const userContent = `
    <!-- Main wrapper -->
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; border:1px solid #ccc; border-radius:10px; overflow:hidden;">

      
      <!-- Logo -->
<div style="text-align:center; padding:10px 0;">
  <img
    src="https://skillorea.com/logotagline.png"
    alt="Skillorea Logo"
    style="display:block; margin:0 auto; width:120px; max-width:100%;"
  >
</div>


      <!-- Header with Blue Overlay -->
      <div style="position: relative; width: 100%; max-width: 600px; overflow:hidden;">
        <img src="https://www.skillorea.com/images/news-header.png" alt="Header Image"
          style="width:100%; height:230px; object-fit:cover; display:block;">
        <div style="
          position:absolute;
          bottom:-15px;
          left:0;
          width:100%;
          height:80px;
          background:#070759;
          border-bottom-left-radius:10px;
          border-bottom-right-radius:10px;
        "></div>
        <div style="
          position:absolute;
          bottom:10px;
          left:0;
          width:100%;
          text-align:center;
          color:white;
          z-index:2;
        ">
          <h2 style="margin:0; font-size:18px;">Welcome Skillorea</h2>
          <p style="margin:5px 0 0 0; font-size:12px;">Beyond the classroom—your all-in-one platform for real-world mastery.</p>
        </div>
      </div>

      <!-- Intro Section -->
      <div style="text-align:center; padding:40px 20px 20px;">
        <h3 style="color:#28015c; margin:0 0 10px; font-size:18px">Your all-in-one Growth Partner</h3>
        <p style="margin:0; color:#544D44; font-size:12px; line-height:1.6;">
          Get ready to experience the future of learning. Skillorea is building a complete learning platform that will help your child with personalized AI and real-world skills for future success.
        </p>
      </div>

      <!-- Features Section -->
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
        <!-- Feature 1 -->
        <tr>
          <td width="50%" style="padding:20px 25px; vertical-align: top; text-align:left;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Meet Rea, Your AI Support</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              Rea is the personalized AI tutor built into Skillorea. Rea is always available to answer questions, guide your learning journey, and make sure you understand every concept completely. With Rea by your side, you always have a dedicated expert ready to help you succeed.
            </p>
          </td>
          <td width="50%" style="padding:20px 25px; vertical-align: middle; text-align:center;">
            <img src="https://www.skillorea.com/images/reaAi.png" alt="AI Support" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
        </tr>

        <!-- Feature 2 -->
        <tr>
          <td width="50%" style="padding:20px 25px; text-align:center; vertical-align:middle;">
            <img src="https://www.skillorea.com/images/smartAI.png" alt="Smart AI Learning" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
          <td width="50%" style="padding:20px 25px; text-align:left; vertical-align:top;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Smart AI Learning</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              Get ready for a truly personal learning experience. Our smart AI will understand your exact learning style, adapt lessons, and provide instant support whenever you get stuck. This technology is designed to make learning easier, faster, and much more engaging for every student.
            </p>
          </td>
        </tr>

        <!-- Feature 3 -->
        <tr>
          <td width="50%" style="padding:20px 25px; text-align:left;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Learn & Earn</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              Learning is about to become more rewarding than ever! Our unique Learn & Earn system will let you gain points for every achievement and milestone you complete. This program is designed to motivate consistent effort and teach valuable money management skills for life.
            </p>
          </td>
          <td width="50%" style="padding:20px 25px; text-align:center;">
            <img src="https://www.skillorea.com/images/learn-news.png" alt="Learn & Earn" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
        </tr>

        <!-- Feature 4 -->
        <tr>
          <td width="50%" style="padding:20px 25px; text-align:center;">
            <img src="https://www.skillorea.com/images/onlinetuition-news.png" alt="Live Online Tuition" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
          <td width="50%" style="padding:20px 25px; text-align:left;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Live Online Tuition</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              Forget outdated tutoring models. Soon, you can join live, interactive sessions with qualified teachers right from your home. This feature will give you the expert guidance you need to tackle any subject and ensure you master concepts completely before moving on.
            </p>
          </td>
        </tr>

        <!-- Feature 5 -->
        <tr>
          <td width="50%" style="padding:20px 25px; text-align:left;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Expert Sports Training</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              We believe in a balanced life. Our platform is preparing to launch expert-led programs for sports training and physical agility. This goes beyond the game—it will help you build discipline, teamwork, and the champion's mindset needed for success in any field.
            </p>
          </td>
          <td width="50%" style="padding:20px 25px; text-align:center;">
            <img src="https://www.skillorea.com/images/sportstraining-news.png" alt="Expert Sports Training" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
        </tr>

        <!-- Feature 6 -->
        <tr>
          <td width="50%" style="padding:20px 25px; text-align:center;">
            <img src="https://www.skillorea.com/images/health-news.png" alt="Health & Wellness" width="220" height="180"
              style="display:block; margin:0 auto; object-fit:contain;">
          </td>
          <td width="50%" style="padding:20px 25px; text-align:left;">
            <h4 style="font-weight:bold; font-size:16px; margin:0 0 10px; color:#28015c;">Health & Wellness</h4>
            <p style="color:#544D44; text-align:justify; line-height:1.5; font-size:13px; margin:0;">
              Total well-being is a core part of growth. We are integrating programs and resources to support your mental and physical health. From stress management tools to fitness tips, the Health & Wellness section will help you stay sharp, focused, and balanced.
            </p>
          </td>
        </tr>
      </table>

      <!-- CTA Section -->
      <div style="background: #070759; color:white; padding:25px; text-align:center; border-radius:0 0 10px 10px;">
        <h3 style="margin:0 0 10px;">Start your Skillorea journey now?</h3>
        <p style="line-height:1.5; margin:0 0 20px; font-size: 12px;">Personalized AI meets real-world skills to build a successful future.</p>

        <div style="
          background-image: url('https://www.skillorea.com/images/news-footer.png');
          background-size: cover;
          background-repeat: no-repeat;
          width: 100%;
          padding: 40px 0;
          text-align: center;
          border-radius: 10px;
        ">
          <a href="APP_STORE_LINK" style="display:inline-block; margin:10px; text-decoration:none;">
            <img src="https://www.skillorea.com/images/app-store.png" alt="App Store" width="140">
          </a>
          <a href="PLAY_STORE_LINK" style="display:inline-block; margin:10px; text-decoration:none;">
            <img src="https://www.skillorea.com/images/google-play.png" alt="Play Store" width="140">
          </a>
        </div>

        <p style="margin-top:20px;">Ready to shine? Let’s begin your success story!<br>
        <strong>Best regards,</strong><br><span style="font-size:12px;">The Skillorea Team</span></p>

        <p style="margin-top:10px;">
          <a href="https://www.instagram.com/ktigcbe_/" target="_blank" style="margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram.png" width="20">
          </a>
          <a href="https://www.facebook.com/ktigcbe" target="_blank" style="margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/facebook.png" width="20">
          </a>
          <a href="https://x.com/ktigcbe" target="_blank" style="margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/x.png" width="20">
          </a>
          <a href="https://www.linkedin.com/company/ktig" target="_blank" style="margin: 0 5px;">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" width="20">
          </a>
        </p>
      </div>
    </div>
  `;

  return `
    <div style="font-family: Arial, sans-serif; padding: 0; margin:0;">
      ${isAdmin ? adminContent : userContent}
    </div>
  `;
};

module.exports = newsletterEmailTemplate;


