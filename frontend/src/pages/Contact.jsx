import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { MessageCircle, Mail, MapPin, Send } from 'lucide-react';
import { contact } from '../mock';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919621379109', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:harshitcreativedesigns@gmail.com';
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold">Get In Touch</h1>
            <p className="text-gray-400 text-lg">
              Have a project in mind? Let's discuss how we can work together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <Card className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all cursor-pointer" onClick={handleWhatsApp}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">WhatsApp</h3>
                    <p className="text-gray-400">{contact.whatsapp}</p>
                    <p className="text-sm text-blue-500 mt-1">Click to chat</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all cursor-pointer" onClick={handleEmail}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <p className="text-gray-400 break-all">{contact.email}</p>
                    <p className="text-sm text-purple-500 mt-1">Send an email</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-white/5 border-white/10 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Location</h3>
                    <p className="text-gray-400">{contact.location}</p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/20 p-6">
                <h3 className="text-white font-semibold mb-2">Quick Response</h3>
                <p className="text-gray-300 text-sm mb-4">
                  For fastest response, message me directly on WhatsApp. I typically respond within a few hours.
                </p>
                <Button onClick={handleWhatsApp} className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Now
                </Button>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <Card className="bg-white/5 border-white/10 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-black border-white/20 text-white placeholder:text-gray-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-black border-white/20 text-white placeholder:text-gray-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="bg-black border-white/20 text-white placeholder:text-gray-500 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2"
                  >
                    <Send className="w-5 h-5" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>

          {/* Bottom CTA */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-blue-100 text-lg mb-8">
              Let's turn your ideas into beautiful, functional designs
            </p>
            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="bg-white text-blue-600 hover:bg-gray-100 gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Start a Conversation
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
