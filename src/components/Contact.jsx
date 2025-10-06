import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

// Make sure to install font-awesome in your project: npm install --save @fortawesome/fontawesome-free
// Or use the CDN link in index.html as per the original data.

const Contact = () => {
  // 1. Ref to access the form element for EmailJS
  const form = useRef();

  // 2. State for managing UI feedback
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // 3. EmailJS credentials (REPLACE THESE WITH YOUR ACTUAL IDs)
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  
  const contactInfo = [
    { icon: 'fas fa-envelope', label: 'Email', value: 'asraar.aj07@gmail.com', link: 'mailto:asraar.aj07@gmail.com' },
    { icon: 'fab fa-linkedin', label: 'LinkedIn', value: 'linkedin.com/in/asraar-javeed-021abd', link: 'https://www.linkedin.com/in/asraar-javeed-021abd' },
    { icon: 'fab fa-github', label: 'GitHub', value: 'github.com/asraar07', link: 'https://github.com/asraar07' },
  ];

  // 4. Form submission logic using EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage('');

    // emailjs.sendForm takes your Service ID, Template ID, and the form element.
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log('EmailJS Success:', result.text);
        setStatusMessage('✅ Message successfully sent!');
        setIsSuccess(true);
        // Reset the form after successful submission
        e.target.reset();
      }, (error) => {
        console.error('EmailJS Error:', error.text);
        setStatusMessage('❌ Failed to send the message. Please try again.');
        setIsSuccess(false);
      })
      .finally(() => {
        setIsSending(false);
        // Clear status message after a few seconds
        setTimeout(() => setStatusMessage(''), 5000);
      });
  };

  return (
    <section id="contact" className="py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-accent mb-2">Let's Connect</h1>
        <p className="text-xl text-text-secondary">Ready to bring your ideas to life? Let's discuss your next project.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 bg-dark-card p-10 rounded-xl shadow-2xl shadow-accent/20">
        
        {/* Contact Info Container */}
        <div className="lg:w-1/2">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Get in Touch</h2>
          <ul className="space-y-6">
            {contactInfo.map((item, index) => (
              <li key={index} className="flex items-center space-x-4">
                <i className={`${item.icon} text-3xl text-accent w-8`}></i>
                <div>
                  <strong className="block text-text-primary font-semibold">{item.label}</strong>
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition duration-300 text-lg">
                    {item.value}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Form Container */}
        <div className="lg:w-1/2">
          {/* 5. Attach the ref to the form */}
          <form className="contact-form space-y-6" ref={form} onSubmit={handleSubmit}>
            
            {/* Form Group: Name */}
            <div>
              <label htmlFor="name" className="block text-text-primary font-medium mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" // Important: Use the same 'name' as your EmailJS template variables
                placeholder="Your name" 
                required 
                className="w-full p-3 rounded-lg bg-dark-base text-text-primary border border-text-secondary/30 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
              />
            </div>
            
            {/* Form Group: Email */}
            <div>
              <label htmlFor="email" className="block text-text-primary font-medium mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" // Important: Use the same 'name' as your EmailJS template variables
                placeholder="your@email.com" 
                required 
                className="w-full p-3 rounded-lg bg-dark-base text-text-primary border border-text-secondary/30 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
              />
            </div>

            {/* Form Group: Message */}
            <div>
              <label htmlFor="message" className="block text-text-primary font-medium mb-2">Message</label>
              <textarea 
                id="message" 
                name="message" // Important: Use the same 'name' as your EmailJS template variables
                placeholder="Tell me about your project..." 
                rows="4"
                required 
                className="w-full p-3 rounded-lg bg-dark-base text-text-primary border border-text-secondary/30 focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-none"
              ></textarea>
            </div>
            
            {/* Status Message Display */}
            {statusMessage && (
                <p className={`text-center font-semibold text-lg ${isSuccess ? 'text-green-500' : 'text-red-500'}`}>
                    {statusMessage}
                </p>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSending} // Disable button while sending
              className={`w-full py-3 px-6 rounded-lg font-bold text-lg transition duration-300 shadow-lg shadow-accent/50 ${
                isSending 
                  ? 'bg-gray-500 cursor-not-allowed' 
                  : 'bg-accent text-dark-base hover:bg-cyan-600'
              }`}
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;