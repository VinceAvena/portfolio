'use client';

import { Code2, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const skillCategories = [
  {
    category: 'Programming Languages',
    icon: Code2,
    skills: ['C++', 'Python', 'Java', 'PHP'],
    color: 'bg-gray-300 dark:bg-gray-600',
  },
  {
    category: 'Web Development',
    icon: Globe,
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
    color: 'bg-gray-300 dark:bg-gray-600',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and frameworks I work with to build modern, scalable applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.category}
                className="border shadow-none hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div
                      className={`p-3 rounded-lg ${category.color} mr-4`}
                    >
                      <Icon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
                    </div>
                    <h3 className="text-xl font-semibold">{category.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-sm px-3 py-1 hover:scale-105 transition-transform cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
