import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { projects } from '../mock';

const Work = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'websites') return project.category.includes('Website');
    if (filter === 'apps') return project.category.includes('App');
    if (filter === 'concepts') return project.type === 'concept';
    return true;
  });

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'websites', label: 'Websites' },
    { id: 'apps', label: 'Apps' },
    { id: 'concepts', label: 'Concepts' }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-4">
          <h1 className="text-4xl lg:text-6xl font-bold">My Work</h1>
          <p className="text-gray-400 text-lg">
            Explore my UI/UX design projects in Figma. Some projects are NDA protected, 
            so company name and logo are hidden.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map((f) => (
            <Button
              key={f.id}
              onClick={() => setFilter(f.id)}
              variant={filter === f.id ? 'default' : 'outline'}
              className={filter === f.id 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'border-white/20 text-white hover:bg-white/5'
              }
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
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
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                      {project.category}
                    </Badge>
                    {project.type === 'nda' && (
                      <Badge variant="outline" className="border-orange-500/50 text-orange-400">
                        NDA
                      </Badge>
                    )}
                  </div>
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

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <Link to="/work">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Back to Work
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/919621379109', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <Link to="/work" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Work
        </Link>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Project Header */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 flex-wrap">
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                {project.category}
              </Badge>
              {project.type === 'nda' && (
                <Badge variant="outline" className="border-orange-500/50 text-orange-400">
                  NDA Protected
                </Badge>
              )}
              <span className="text-gray-400 text-sm">{project.year}</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold">{project.title}</h1>
            <p className="text-gray-400 text-lg">{project.overview}</p>
          </div>

          {/* Project Details */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white font-semibold mb-2">My Role</h3>
              <p className="text-gray-400">{project.role}</p>
            </Card>
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white font-semibold mb-2">Tools Used</h3>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag, idx) => (
                  <Badge key={idx} variant="outline" className="border-white/20 text-gray-300">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Deliverables */}
          <div>
            <h2 className="text-2xl font-bold mb-6">What I Delivered</h2>
            <Card className="bg-white/5 border-white/10 p-6">
              <ul className="space-y-3">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Project Image */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Project Preview</h2>
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto"
              />
            </div>
            {project.type === 'nda' && (
              <p className="text-gray-400 text-sm mt-4 italic">
                Due to NDA, company branding and sensitive information are protected.
              </p>
            )}
          </div>

          {/* CTA */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Want a similar design?</h3>
            <p className="text-blue-100 mb-6">Let's discuss your project on WhatsApp</p>
            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="bg-white text-blue-600 hover:bg-gray-100 gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Me
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Work;
