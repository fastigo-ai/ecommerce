import React from 'react';

const ContactUs = () => {
  return (
    <section className="bg-white text-black">
      <div className="relative bg-cover bg-center py-16" style={{ backgroundImage: `url('https://flowbite.s3.amazonaws.com/blocks/marketing-ui/contact-us/contact-us-1.png')` }}>
        <div className="bg-white bg-opacity-80 max-w-2xl mx-auto p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-2">Contact Us</h2>
          <p className="text-center text-black mb-8">
            We use an agile approach to test assumptions and connect with the needs of your audience early and often.
          </p>

          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium">First Name</label>
                <input type="text" className="w-full rounded-lg bg-white border border-gray-700 text-sm p-2.5 focus:ring-primary-500 focus:border-primary-500" placeholder="Bonnie" />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Last Name</label>
                <input type="text" className="w-full rounded-lg bg-white border border-gray-700 text-sm p-2.5" placeholder="Green" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm font-medium">Your email</label>
                <input type="email" className="w-full rounded-lg bg-white border border-gray-700 text-sm p-2.5" placeholder="name@flowbite.com" />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Phone Number</label>
                <input type="tel" className="w-full rounded-lg bg-white border border-gray-700 text-sm p-2.5" placeholder="+12 345 6789" />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Your message</label>
              <textarea rows="5" className="w-full rounded-lg bg-white border border-gray-700 text-sm p-2.5" placeholder="Leave a comment..." />
            </div>

            <p className="text-xs text-black">
              By submitting this form you agree to our <a href="#" className="underline text-primary-400">terms and conditions</a> and our <a href="#" className="underline text-primary-400">privacy policy</a>.
            </p>

            <button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium">
              Send message
            </button>
          </form>
        </div>
      </div>

      {/* Contact Info Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 py-12 max-w-screen-xl mx-auto text-center border-t border-gray-800">
        <div>
          <div className="flex justify-center mb-2">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M16 12H8m0 0l4-4m-4 4l4 4m8-12H4a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z" />
            </svg>
          </div>
          <h4 className="font-semibold text-black mb-1">Email us:</h4>
          <p className="text-sm text-black">Email us for general queries, including marketing and partnership opportunities.</p>
          <p className="text-sm font-medium text-black mt-1">hello@flowbite.com</p>
        </div>

        <div>
          <div className="flex justify-center mb-2">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 5a2 2 0 012-2h3.6a1 1 0 01.9.6l1.5 3.2a1 1 0 01-.1 1L9.6 9.6a11 11 0 005 5l1.2-1.2a1 1 0 011-.1l3.2 1.5a1 1 0 01.6.9V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" />
            </svg>
          </div>
          <h4 className="font-semibold text-black mb-1">Call us:</h4>
          <p className="text-sm text-black">Call us to speak to a member of our team. We are always happy to help.</p>
          <p className="text-sm font-medium text-black mt-1">+1 (646) 786-5060</p>
        </div>

        <div>
          <div className="flex justify-center mb-2">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18.364 5.636a9 9 0 00-12.728 0M5.636 18.364a9 9 0 0012.728 0M4.222 15.778A12 12 0 0115.778 4.222m3.182 3.182A12 12 0 018.222 19.778" />
            </svg>
          </div>
          <h4 className="font-semibold text-black mb-1">Support</h4>
          <p className="text-sm text-black">Email us for general queries, including marketing and partnership opportunities.</p>
          <a href="#" className="mt-2 inline-block text-sm font-medium text-black hover:underline">Support center</a>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
