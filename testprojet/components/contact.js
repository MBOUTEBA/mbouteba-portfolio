import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('Veuillez remplir tous les champs');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('Veuillez entrer une adresse email valide');
      return;
    }

    setSubmitStatus('Message envoyé avec succès ! Merci de votre contact.');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setSubmitStatus('');
    }, 5000);
  };

  return (
    <section id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div id="contact_header_container" className="mb-12 text-center">
          <h2 id="contact_title" className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Me Contacter
          </h2>
          <div id="contact_title_accent" className="w-20 h-1 bg-purple-400 rounded mx-auto"></div>
          <p id="contact_subtitle" className="text-lg text-gray-300 mt-4">
            Vous avez une question ou une opportunité ? N'hésitez pas à me contacter.
          </p>
        </div>

        <div id="contact_content_grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div id="contact_info_container" className="space-y-8">
            <div id="contact_info_item_1" className="flex items-start">
              <div id="contact_info_icon_1" className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                <span id="contact_info_icon_text_1" className="text-white text-xl">
                  ✉
                </span>
              </div>
              <div id="contact_info_text_1">
                <h3 id="contact_info_title_1" className="font-bold text-white mb-1">
                  Email
                </h3>
                <p id="contact_info_value_1" className="text-gray-300">
                  marwane.bouteba@gmail.com
                </p>
              </div>
            </div>

            <div id="contact_info_item_2" className="flex items-start">
              <div id="contact_info_icon_2" className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                <span id="contact_info_icon_text_2" className="text-white text-xl">
                  📍
                </span>
              </div>
              <div id="contact_info_text_2">
                <h3 id="contact_info_title_2" className="font-bold text-white mb-1">
                  Localisation
                </h3>
                <p id="contact_info_value_2" className="text-gray-300">
                  Paris, France
                </p>
              </div>
            </div>

            <div id="contact_info_item_3" className="flex items-start">
              <div id="contact_info_icon_3" className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                <span id="contact_info_icon_text_3" className="text-white text-xl">
                  💼
                </span>
              </div>
              <div id="contact_info_text_3">
                <h3 id="contact_info_title_3" className="font-bold text-white mb-1">
                  Disponibilité
                </h3>
                <p id="contact_info_value_3" className="text-gray-300">
                  Disponible pour des missions et opportunités
                </p>
              </div>
            </div>
          </div>

          <div id="contact_form_container" className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-8 border border-white border-opacity-20">
            <form id="contact_form" onSubmit={handleSubmit} className="space-y-6">
              <div id="contact_form_group_name">
                <label id="contact_form_label_name" htmlFor="name" className="block text-white font-semibold mb-2">
                  Nom
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                />
              </div>

              <div id="contact_form_group_email">
                <label id="contact_form_label_email" htmlFor="email" className="block text-white font-semibold mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="votre.email@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                />
              </div>

              <div id="contact_form_group_message">
                <label id="contact_form_label_message" htmlFor="message" className="block text-white font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Votre message..."
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all resize-none"
                ></textarea>
              </div>

              <button
                id="contact_form_submit_button"
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Envoyer le message
              </button>

              {submitStatus && (
                <div
                  id="contact_form_status_message"
                  className={`p-4 rounded-lg text-center font-semibold ${
                    submitStatus.includes('succès')
                      ? 'bg-green-500 bg-opacity-20 text-green-200 border border-green-400'
                      : 'bg-red-500 bg-opacity-20 text-red-200 border border-red-400'
                  }`}
                >
                  {submitStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}