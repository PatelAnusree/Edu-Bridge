import React, { useState } from 'react';
import '../../styles/sections/faq.css';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How does the mentor matching algorithm work?',
      answer: 'Our algorithm considers subject expertise, availability, teaching style, location preference, and experience level to find the best mentor match for each student.'
    },
    {
      question: 'Do I need to be verified to be a mentor?',
      answer: 'Yes, all mentors go through a verification process including identity verification, background check, and proof of expertise.'
    },
    {
      question: 'Can I schedule sessions at my convenience?',
      answer: 'Absolutely! Both students and mentors can set their availability, and sessions are scheduled based on mutual convenience.'
    },
    {
      question: 'Are the sessions recorded?',
      answer: 'Sessions can be recorded if both parties consent. Recordings are securely stored and accessible to the student for future reference.'
    },
    {
      question: 'What if I am not satisfied with my mentor?',
      answer: 'We have a satisfaction guarantee. If you are not happy, you can request a different mentor match at no additional cost.'
    },
    {
      question: 'How are payments handled?',
      answer: 'All payments are processed securely through our platform. Mentors are paid based on completed sessions.'
    },
  ];

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="faq-question">
                <h4>{faq.question}</h4>
                <span className="faq-toggle">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
