import React, { useState } from 'react';
import { Plus, X, Code } from 'lucide-react';
import { Skill } from '../../types';

interface SkillsFormProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onChange }) => {
  const [newSkill, setNewSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Technical');
  const [selectedLevel, setSelectedLevel] = useState<Skill['level']>('Intermediate');

  const categories = ['Technical', 'Soft Skills', 'Languages', 'Tools', 'Frameworks'];
  const levels: Skill['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const skill: Skill = {
        id: `skill-${Date.now()}`,
        name: newSkill.trim(),
        level: selectedLevel,
        category: selectedCategory,
      };
      onChange([...skills, skill]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillId: string) => {
    onChange(skills.filter(skill => skill.id !== skillId));
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const getLevelColor = (level: Skill['level']) => {
    switch (level) {
      case 'Beginner':
        return 'bg-yellow-100 text-yellow-800';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-800';
      case 'Advanced':
        return 'bg-green-100 text-green-800';
      case 'Expert':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills</h2>
        <p className="text-gray-600 mb-6">
          Add your skills and categorize them by type and proficiency level.
        </p>
      </div>

      {/* Add New Skill */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Skill</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skill Name
            </label>
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., React, JavaScript, Communication"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Level
            </label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as Skill['level'])}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {levels.map(level => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          onClick={handleAddSkill}
          disabled={!newSkill.trim()}
          className="mt-4 flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Skill
        </button>
      </div>

      {/* Skills Display */}
      {skills.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
          <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No skills added yet</p>
          <p className="text-gray-500 text-sm">Add your first skill above</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-lg font-medium text-gray-900 mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {categorySkills.map(skill => (
                  <div
                    key={skill.id}
                    className="inline-flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm"
                  >
                    <span className="text-gray-900 mr-2">{skill.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(skill.level)}`}>
                      {skill.level}
                    </span>
                    <button
                      onClick={() => handleRemoveSkill(skill.id)}
                      className="ml-2 text-gray-400 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">
            <strong>Tip:</strong> You have {skills.length} skills across {Object.keys(groupedSkills).length} categories. 
            Make sure to highlight your most relevant skills for the positions you&apos;re applying for.
          </p>
        </div>
      )}
    </div>
  );
};
