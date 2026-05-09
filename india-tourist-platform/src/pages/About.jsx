import React from 'react';
import { FaHeartbeat, FaGlobeAmericas, FaUsers, FaAward } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-dark mb-4">About India Tour</h1>
          <p className="text-xl text-gray-600">Your gateway to discovering the beauty of India</p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-12 mb-12">
          <h2 className="text-3xl font-bold text-dark mb-6">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-8">
            At India Tour, we are committed to providing unforgettable travel experiences across
            India. Our mission is to showcase the incredible diversity, rich culture, and natural
            beauty of India to travelers from around the world. We believe in sustainable tourism
            that benefits local communities and preserves India's heritage for future generations.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: <FaHeartbeat className="text-4xl text-primary" />,
                title: 'Passion for Travel',
                description: 'We love what we do and it shows in every experience we create.',
              },
              {
                icon: <FaGlobeAmericas className="text-4xl text-primary" />,
                title: 'Local Expertise',
                description: 'Our team knows India inside and out with years of experience.',
              },
              {
                icon: <FaUsers className="text-4xl text-primary" />,
                title: 'Community Focused',
                description: 'We support local communities and responsible tourism practices.',
              },
              {
                icon: <FaAward className="text-4xl text-primary" />,
                title: 'Award Winning',
                description: 'Recognized for excellence in service and customer satisfaction.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-bold text-dark mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg shadow-md p-12 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '50,000+', label: 'Happy Travelers' },
              { number: '200+', label: 'Destinations' },
              { number: '15+', label: 'Years Experience' },
              { number: '4.8★', label: 'Average Rating' },
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-md p-12">
          <h2 className="text-3xl font-bold text-dark mb-8 text-center">Our Team</h2>
          <p className="text-gray-600 text-lg text-center mb-8 leading-8">
            Our dedicated team of travel experts, guides, and support staff work tirelessly to
            ensure every moment of your journey through India is memorable. From experienced
            tour guides who share their knowledge of local culture and history, to customer
            service representatives available 24/7, we are here to make your trip perfect.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Vinita Chandel', role: 'Founder & CEO' },
              { name: 'Nitin Boralkar', role: 'Travel Director' },
              { name: 'Yogeshwar Yeola', role: 'Customer Experience Manager' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl font-bold">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-bold text-dark">{member.name}</h3>
                <p className="text-primary font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
