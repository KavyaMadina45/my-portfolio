import React from 'react'
import './Contact.css'
import {useState} from 'react';

const Contact = () => {
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "17a95bba-ac31-463c-b942-a3ef95e240ce");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? alert(data.message) : "Error");
  };
  return (
    <div className='contact'>
        <div className='contact-title'>
            <h1>Get in touch</h1>
        </div>
        <div className='contact-section'>
            <div className='contact-left'>
                <h1>Let's talk</h1>
                <p>I'm currently available to take on new projects, so feel free to contact</p>
                {/* <div className='contact-details'>
                    <div className='contact-detail'>
                        
                    </div>
                    <div className='contact-detail'>
                        
                    </div>
                    <div className='contact-detail'>
                        
                    </div>
                </div> */}

                <form onSubmit={onSubmit} className='contact-right'>
                    <label htmlFor=''>
                        Your name
                    </label>
                    <input type="text" placeholder='Enter your name' name="name"/>
                    <label htmlFor=''>
                        Your Email
                    </label>
                    <input type="email" placeholder='Enter your email' name="email"/>
                    <label htmlFor=''>
                        Write your message here
                    </label>
                    <textarea name="message" rows="8" placeholder='Enter your message'>
                    </textarea>
                    <button type="submit" className='contact-submit'>Submit</button>
                    <p>{result}</p>
                </form>

            </div>
        </div>
      
    </div>
  )
}

export default Contact
