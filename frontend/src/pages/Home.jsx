import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  MessageCircle, Mail, ArrowRight, Briefcase, Shield, 
  CheckCircle, Layout, Smartphone, FileText, 
  BarChart3, RefreshCw, Image 
} from 'lucide-react';
import { projects, trustPoints, services, process } from '../mock';

const iconMap = {
  Briefcase,
  Shield,
  CheckCircle,
  MessageCircle,
  Layout,
  Smartphone,
  FileText,
  BarChart3,
  RefreshCw,
  Image
};

const Home = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919621379109', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:harshitcreativedesigns@gmail.com';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20">
                Available for projects • NDA-friendly
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Modern App & Website
                <span className="text-blue-500"> UI Design </span>
                in Figma
              </h1>
              <p className="text-gray-400 text-base leading-relaxed">
                I design clean, premium and user-friendly UI/UX for startups and businesses. 
                Fast delivery, modern layout, and developer-friendly handoff.
              </p>
              <p className="text-sm text-gray-500">
                Real client work • NDA protected projects • Payment proof available
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={handleWhatsApp}
                  className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Me
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-white/20 text-white hover:bg-white/5"
                >
                  <Link to="/work">View Work</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 overflow-hidden">
                <img
                  src="https://customer-assets.emergentagent.com/job_designharshit/artifacts/676qy9mu_Harshit%201.jpeg"
                  alt="Harshit - UI/UX Designer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-12 border-y border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustPoints.map((point, index) => {
              const Icon = iconMap[point.icon];
              return (
                <Card key={index} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                  <Icon className="w-8 h-8 text-blue-500 mb-3" />
                  <h3 className="text-white font-semibold mb-1">{point.title}</h3>
                  <p className="text-gray-400 text-sm">{point.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">Selected Work</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A few highlights of my work. Some projects are NDA protected, so company identity is hidden.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} to={`/work/${project.id}`}>
                <Card className="bg-white/5 border-white/10 overflow-hidden hover:bg-white/10 transition-all group">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                      {project.category}
                    </Badge>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="text-gray-400 text-sm">{project.description}</p>
                    <div className="flex items-center gap-2 text-blue-500 text-sm font-medium group-hover:gap-3 transition-all">
                      View Case Study <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32 bg-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">Design Services</h2>
            <p className="text-gray-400 text-lg">Comprehensive UI/UX design solutions</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="bg-black border-white/10 p-8 hover:border-blue-500/50 transition-all">
                  <Icon className="w-10 h-10 text-blue-500 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <ul className="space-y-2">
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
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20 p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Need a clean modern UI this week?</h3>
            <p className="text-gray-400 mb-6">Message me on WhatsApp for quick turnaround</p>
            <Button onClick={handleWhatsApp} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
              <MessageCircle className="w-5 h-5" />
              Message on WhatsApp
            </Button>
          </Card>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">My Simple Design Process</h2>
            <p className="text-gray-400 text-lg">From concept to delivery in 5 clear steps</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {process.map((step, index) => (
              <Card key={index} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 font-bold text-lg flex-shrink-0">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="py-20 lg:py-32 bg-white/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold">Proof of Work</h2>
            <p className="text-gray-400 text-lg">
              I have delivered real client projects (NDA protected). Payment proof is available on request.
            </p>
            <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/20 p-8">
              <div className="text-4xl font-bold text-blue-500 mb-2">₹4,000+</div>
              <p className="text-white text-lg">Earned from real client design work</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-12 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Let's Build Your Next Design</h2>
            <p className="text-blue-100 text-lg mb-8">
              App UI, Website UI, Landing pages, Dashboards & Creatives
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                onClick={handleWhatsApp}
                className="bg-white text-blue-600 hover:bg-gray-100 gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Now
              </Button>
              <Button
                size="lg"
                onClick={handleEmail}
                variant="outline"
                className="border-white text-white hover:bg-white/10 gap-2"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
