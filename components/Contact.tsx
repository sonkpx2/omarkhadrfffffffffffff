
import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { apiService } from '../services/api';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    const response = await apiService.submitContactForm(formData);
    
    if (response.success) {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
    }
    setResponseMsg(response.message);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Contact</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white">Let's build something great.</h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                I'm currently looking for new opportunities and collaborations. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <Mail />, label: 'Email', value: 'hello@nexus.dev' },
                { icon: <Phone />, label: 'Phone', value: '+1 (555) 000-0000' },
                { icon: <MapPin />, label: 'Location', value: 'San Francisco, CA' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-indigo-400 border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{item.label}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-8 md:p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative">
            {status === 'success' ? (
              <div className="flex flex-col items-center text-center space-y-4 py-12 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-2xl font-bold text-white">Message Sent!</h4>
                <p className="text-slate-400">{responseMsg}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-5 py-3.5 bg-slate-950 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-5 py-3.5 bg-slate-950 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    className="w-full px-5 py-3.5 bg-slate-950 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Message</label>
                  <textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-5 py-3.5 bg-slate-950 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-white transition-all placeholder:text-slate-600 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-4 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-sm">
                    <AlertCircle size={18} />
                    {responseMsg}
                  </div>
                )}

                <button 
                  disabled={status === 'loading'}
                  type="submit" 
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                >
                  {status === 'loading' ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>Send Message <Send size={20} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
