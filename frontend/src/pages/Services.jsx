import React from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { MessageCircle, CheckCircle, Layout, Smartphone, FileText, BarChart3, RefreshCw, Image } from 'lucide-react';
import { services, pricing } from '../mock';

const iconMap = {
  Layout,
  Smartphone,
  FileText,
  BarChart3,
  RefreshCw,
  Image
};

const Services = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919621379109', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h1 className="text-4xl lg:text-6xl font-bold">Design Services</h1>
          <p className="text-gray-400 text-lg">
            Professional UI/UX design services in Figma for modern apps, websites, and digital products. 
            Clean design, fast delivery, and developer-friendly handoff.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.id} className="bg-white/5 border-white/10 p-8 hover:border-blue-500/50 transition-all">
                <Icon className="w-12 h-12 text-blue-500 mb-4" />
                <h3 className="text-2xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Pricing Section */}
        <div className="mb-20">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">Flexible Pricing</h2>
            <p className="text-gray-400 text-lg">
              Choose a plan that fits your project needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pricing.map((plan) => (
              <Card
                key={plan.id}
                className={`p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/50'
                    : 'bg-white/5 border-white/10'
                } hover:scale-105 transition-transform`}
              >
                {plan.popular && (
                  <Badge className="bg-blue-500 text-white mb-4">Most Popular</Badge>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.subtitle}</p>
                <div className="text-3xl font-bold text-blue-500 mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={handleWhatsApp}
                  className={plan.popular 
                    ? 'w-full bg-blue-600 hover:bg-blue-700 text-white' 
                    : 'w-full bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }
                >
                  Get Quote
                </Button>
              </Card>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">
            Final pricing depends on number of screens/pages and complexity.
          </p>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-12 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get Quote on WhatsApp</h2>
          <p className="text-blue-100 text-lg mb-8">
            Share your project details and get a custom quote within 24 hours
          </p>
          <Button
            size="lg"
            onClick={handleWhatsApp}
            className="bg-white text-blue-600 hover:bg-gray-100 gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Message Now
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Services;
