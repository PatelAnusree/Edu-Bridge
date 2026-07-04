import React from 'react';
import '../../styles/sections/testimonials.css';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Aarav Patel',
      role: 'High School Student',
      text: 'EduBridge connected me with an amazing mentor who made Math so easy to understand. I improved my grades by 30%!',
      avatar: '👨‍🎓'
    },
    {
      name: 'Priya Sharma',
      role: 'College Student',
      text: 'The personalized learning path was perfect for my needs. I passed my certification exam on the first try!',
      avatar: '👩‍🎓'
    },
    {
      name: 'Vikram Kumar',
      role: 'Volunteer Mentor',
      text: 'Mentoring through EduBridge is incredibly rewarding. The platform makes it easy to track student progress.',
      avatar: '👨‍🏫'
    },
    {
      name: 'Anaya Singh',
      role: 'Working Professional Mentor',
      text: 'I love sharing my expertise with students. EduBridge provides all the tools I need to be an effective mentor.',
      avatar: '👩‍💼'
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Users Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card card">
              <div className="testimonial-avatar">{testimonial.avatar}</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <h4>{testimonial.name}</h4>
              <p className="testimonial-role">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
