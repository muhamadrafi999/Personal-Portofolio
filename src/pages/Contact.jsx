import React, { useState, useEffect } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { socialLinks } from '../data/social';
import { FiExternalLink, FiMail, FiSend, FiUser, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
    checkEmailStatus();

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkEmailStatus();
      }
    };

    const handlePageShow = (event) => {
      if (event.persisted) {
        checkEmailStatus();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  const checkEmailStatus = () => {
    const emailSent = sessionStorage.getItem('emailSent');
    if (emailSent === 'true') {
      setShowSuccessPopup(true);
      sessionStorage.removeItem('emailSent');
      
      setTimeout(() => {
        setShowSuccessPopup(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    sessionStorage.setItem('emailSent', 'true');
    sessionStorage.setItem('senderName', formData.name);
    
    const subject = `Pesan dari ${formData.name}`;
    const body = `Nama: ${formData.name}%0AEmail: ${formData.email}%0A%0APesan:%0A${formData.message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=rafiw756@gmail.com&su=${encodeURIComponent(subject)}&body=${body}`;
    
    window.open(gmailUrl, '_blank');
    
    setIsSent(true);
    setIsLoading(false);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <SectionWrapper title="Hubungi Saya">
      <div className="max-w-5xl mx-auto">
        {showSuccessPopup && (
          <div className="fixed inset-0 flex items-center justify-center z-50 animate-fade-in">
            <div className="absolute inset-0 bg-black/70" onClick={() => setShowSuccessPopup(false)} />
            <div className="relative bg-gradient-to-br from-dark to-darker rounded-2xl p-6 max-w-md mx-4 border border-green-500/50 shadow-2xl animate-scale-in">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiCheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold gradient-text mb-2">Pesan Berhasil Terkirim! 🎉</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Terima kasih telah menghubungi saya. Saya akan membalas pesan Anda secepat mungkin.
                </p>
                <div className="bg-accent/10 rounded-lg p-3 mb-4">
                  <p className="text-accent-light text-xs">Pesan akan dibalas ke email Anda</p>
                </div>
                <button
                  onClick={() => setShowSuccessPopup(false)}
                  className="px-6 py-2 bg-accent rounded-lg text-white text-sm hover:bg-accent-light transition-all duration-300"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
            <FiMail className="w-4 h-4 text-accent-light" />
            <span className="text-sm text-accent-light font-medium">Get in Touch</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
            Mari Berkolaborasi
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Ada pertanyaan atau ingin berdiskusi? Jangan ragu untuk menghubungi saya!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-dark/40 to-dark/20 rounded-2xl p-6 border border-gray-800/50">
            <h3 className="text-xl font-bold gradient-text mb-2">Kirim Pesan</h3>
            <p className="text-gray-400 text-sm mb-6">
              Isi form di bawah, saya akan merespon secepat mungkin
            </p>

            {isSent && (
              <div className="mb-4 p-3 bg-blue-500/20 border border-blue-500/50 rounded-lg flex items-center gap-2 animate-fade-in">
                <FiMail className="w-5 h-5 text-blue-500" />
                <p className="text-blue-500 text-sm">Gmail akan terbuka di tab baru! Kirim pesan Anda dari sana 🙏</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <FiUser className="inline w-4 h-4 mr-1 text-accent-light" />
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-dark/50 border border-gray-700 rounded-lg focus:outline-none focus:border-accent text-gray-200 transition-colors"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <FiMail className="inline w-4 h-4 mr-1 text-accent-light" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-dark/50 border border-gray-700 rounded-lg focus:outline-none focus:border-accent text-gray-200 transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <FiMessageSquare className="inline w-4 h-4 mr-1 text-accent-light" />
                  Pesan
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2.5 bg-dark/50 border border-gray-700 rounded-lg focus:outline-none focus:border-accent text-gray-200 transition-colors resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-accent to-accent-light rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  'Memproses...'
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    Kirim Pesan
                  </>
                )}
              </button>
            </form>
          </div>
          <div>
            <div className="bg-gradient-to-br from-dark/40 to-dark/20 rounded-2xl p-6 border border-gray-800/50 mb-6">
              <h3 className="text-xl font-bold gradient-text mb-2">Atau Lewat Sini</h3>
              <p className="text-gray-400 text-sm mb-4">
                Bisa juga hubungi saya melalui platform berikut
              </p>
              
              <div className="space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-dark/30 rounded-xl hover:bg-dark/50 transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="p-2 bg-dark rounded-lg">
                        <Icon className="w-5 h-5" style={{ color: social.color }} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-200">{social.name}</p>
                        <p className="text-xs text-gray-500">{social.username}</p>
                      </div>
                      <FiExternalLink className="w-4 h-4 text-gray-500" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-r from-accent/5 to-accent-light/5 rounded-xl p-4 border border-accent/20 text-center">
              <p className="text-gray-400 text-xs">
                💡 Setelah mengirim email di Gmail, <span className="text-accent-light">kembali ke tab ini</span>
                <br />
                Popup konfirmasi akan muncul otomatis!
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;