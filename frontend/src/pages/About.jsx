import React from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { MessageCircle, CheckCircle } from 'lucide-react';

const About = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919621379109', '_blank');
  };

  const skills = [
    'Clean modern UI design',
    'Smooth user flow planning',
    'Consistent design systems',
    'Component libraries',
    'Developer-friendly handoff',
    'Fast communication',
    'Figma prototyping',
    'Responsive layouts'
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-20">
            <div className="space-y-5">
              <h1 className="text-4xl lg:text-5xl font-bold">
                Hi, I'm <span className="text-blue-500">Harshit</span>
              </h1>
              <p className="text-xl text-gray-400">
                UI/UX Designer specializing in Figma
              </p>
              <p className="text-gray-400 leading-relaxed">
                I design modern, clean and user-friendly app & website interfaces in Figma. 
                I have worked on real client projects including 2 full websites and 1 mobile 
                app UI design (NDA protected).
              </p>
              <Button
                size="lg"
                onClick={handleWhatsApp}
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Let's Work Together
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 overflow-hidden p-4">
                <img
                  src="https://customer-assets.emergentagent.com/job_designharshit/artifacts/676qy9mu_Harshit%201.jpeg"
                  alt="Harshit - UI/UX Designer"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* What I Do */}
          <div className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">What I Do</h2>
            <Card className="bg-white/5 border-white/10 p-8">
              <p className="text-gray-300 leading-relaxed mb-6">
                I specialize in creating beautiful, functional UI/UX designs that help businesses 
                and startups stand out. My designs focus on:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {skills.map((skill, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Experience */}
          <div className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">Experience</h2>
            <Card className="bg-white/5 border-white/10 p-8">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-500">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Client Project (NDA Protected)
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Delivered 2 complete website UI designs and 1 mobile app UI design in Figma. 
                    All projects completed with attention to detail, modern design trends, and 
                    developer-friendly handoff.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <div className="bg-white/5 px-4 py-2 rounded-lg">
                      <div className="text-sm text-gray-400">Projects Completed</div>
                      <div className="text-xl font-bold text-white">3</div>
                    </div>
                    <div className="bg-white/5 px-4 py-2 rounded-lg">
                      <div className="text-sm text-gray-400">Earnings</div>
                      <div className="text-xl font-bold text-blue-500">₹4,000+</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Tools */}
          <div className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">Tools & Software</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white/5 border-white/10 p-6 text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Figma</h3>
                <p className="text-gray-400 text-sm">Primary design tool</p>
              </Card>
              <Card className="bg-white/5 border-white/10 p-6 text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.3 0L0 7.7v8.6L13.3 24l13.3-7.7V7.7L13.3 0zm0 2.3l9.3 5.4-9.3 5.4-9.3-5.4 9.3-5.4zm-11 13.4l9.3 5.4v-8.6L2.3 7.7v8z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Adobe XD</h3>
                <p className="text-gray-400 text-sm">Prototyping</p>
              </Card>
              <Card className="bg-white/5 border-white/10 p-6 text-center">
                <div className="w-16 h-16 bg-pink-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.89 3L14.85 3.4L11.11 21L9.15 20.6L12.89 3M19.59 12L16 8.41V5.58L22.42 12L16 18.41V15.58L19.59 12M1.58 12L8 5.58V8.41L4.41 12L8 15.58V18.41L1.58 12Z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">HTML/CSS</h3>
                <p className="text-gray-400 text-sm">Basic knowledge</p>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-blue-100 text-lg mb-8">
              Have a project in mind? Let's discuss how I can help bring your vision to life.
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

export default About;
