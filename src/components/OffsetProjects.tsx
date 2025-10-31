import React from 'react';
import { Leaf } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: 'Amazon Rainforest Conservation',
    location: 'Brazil',
    impact: '50,000 tons CO₂',
    price: '$15/ton',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 2,
    name: 'Wind Farm Development',
    location: 'Scotland',
    impact: '75,000 tons CO₂',
    price: '$12/ton',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=1000',
  },
];

export function OffsetProjects() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold flex items-center">
          <Leaf className="h-5 w-5 text-green-500 mr-2" />
          Carbon Offset Projects
        </h3>
      </div>
      <div className="divide-y divide-gray-100">
        {projects.map(project => (
          <div key={project.id} className="p-6 flex items-center space-x-4">
            <img
              src={project.image}
              alt={project.name}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{project.name}</h4>
              <p className="text-sm text-gray-500">{project.location}</p>
              <div className="mt-2 flex items-center space-x-4">
                <span className="text-sm text-gray-600">Impact: {project.impact}</span>
                <span className="text-sm text-gray-600">Price: {project.price}</span>
              </div>
            </div>
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
              Invest
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}