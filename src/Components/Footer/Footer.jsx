// import React from 'react'
// import './Footer.css'

// const Footer = () => {
//   return (
//     <div className='footer'>
//       <div className='footer-top'>
//         <div className='footer-top-left'>
//           <h1>Kavya</h1>
//           <p>
//             I am a frontend developer passionate about creating
//             beautiful and responsive websites.
//           </p>
//         </div>

//         <div className='footer-top-right'>
//           <div className='footer-email-input'>
//             <input type="email" placeholder='Enter your email' />
//             <button>Subscribe</button>
//           </div>
//         </div>
//       </div>

//       <hr />

//       <div className='footer-bottom'>
//         <p className='footer-bottom-left'>
//           © 2026 Kavya. All rights reserved.
//         </p>

//         <div className='footer-bottom-right'>
//           <p>Privacy Policy</p>
//           <p>Terms of Service</p>
//           <p>Connect with me</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Footer
import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
      <hr />
      <div className='footer-bottom'>
        <p>© 2026 Kavya Madina. All rights reserved.</p>
        <div className='footer-links'>
          <p>Privacy</p>
          <p>Terms</p>
          <p>Contact</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
