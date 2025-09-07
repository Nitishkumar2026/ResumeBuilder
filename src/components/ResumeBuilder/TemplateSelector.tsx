import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Resume } from '../../types';

interface TemplateSelectorProps {
  selected: Resume['template'];
  onSelect: (template: Resume['template']) => void;
}

const templates: { id: Resume['template']; name: string; thumbnail: string }[] = [
  { id: 'modern', name: 'Modern', thumbnail: 'https://i.imgur.com/sUaFCo8.png' },
  { id: 'classic', name: 'Classic', thumbnail: 'https://i.imgur.com/uNGRp2H.png' },
  { id: 'minimal', name: 'Minimal', thumbnail: 'https://i.imgur.com/TETD3y8.png' },
  { id: 'creative', name: 'Creative', thumbnail: 'https://i.imgur.com/2YfQe5g.png' },
  { id: 'corporate', name: 'Corporate', thumbnail: 'https://i.imgur.com/5VwLzXF.png' },
  { id: 'tech', name: 'Tech', thumbnail: 'https://i.imgur.com/p8qjSjJ.png' },
  { id: 'elegant', name: 'Elegant', thumbnail: 'https://i.imgur.com/qK3tY7G.png' },
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selected, onSelect }) => {
  return (
    <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">Select a Template</h3>
      <div className="grid grid-cols-2 gap-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(template.id)}
            className={`relative rounded-lg overflow-hidden cursor-pointer border-2 ${
              selected === template.id ? 'border-blue-500' : 'border-transparent'
            }`}
          >
            <img src={template.thumbnail} alt={`${template.name} template thumbnail`} className="w-full h-auto aspect-[1/1.414]" />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-end p-2">
              <span className="text-white text-sm font-semibold">{template.name}</span>
            </div>
            {selected === template.id && (
              <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                <CheckCircle className="h-4 w-4" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
