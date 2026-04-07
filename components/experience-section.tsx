'use client';

import { Briefcase, Users, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const experiences = [
  {
    title: 'Explorer',
    type: 'Continuous Learning Journey',
    period: 'Ongoing',
    description:
      'Actively engaging in seminars and workshops to broaden technical knowledge and stay current with industry trends. Taking on challenging projects and problems to develop practical skills. Embracing a growth mindset and pursuing diverse learning opportunities across web development, software design, and emerging technologies.',
    technologies: ['Learning', 'Problem-Solving', 'Seminars', 'Growth Mindset'],
    icon: Users,
  },
  {
    title: 'Self-Directed Learning',
    type: 'Personal Development',
    period: 'Ongoing',
    description:
      'Committed to continuous self-improvement through independent study and hands-on practice. Actively seeking out resources, tutorials, and documentation to master new technologies and refine existing skills. Focused on applying knowledge to real-world scenarios and iterating on projects to enhance code quality and user experience.',
    technologies: ['Self-Learning', 'Code Improvement', 'Practice', 'Iteration'],
    icon: Briefcase,
  },
  {
    title: 'Strategic Planning & Problem Prevention',
    type: 'Forward-Thinking Approach',
    period: 'Ongoing',
    description:
      'Focused on thinking ahead and anticipating potential challenges in projects and workflows. Dedicated to creating comprehensive plans and strategies to prevent problems before they arise. Proactively analyzing requirements, identifying edge cases, and implementing solutions that ensure long-term success and minimize technical debt.',
    technologies: ['Planning', 'Problem Prevention', 'Strategic Thinking', 'Analysis'],
    icon: Briefcase,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My learning journey and professional growth path
          </p>
        </div>

        <div className="relative pl-8 md:pl-12">
          {/* Vertical timeline line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-1 bg-gray-300 dark:bg-gray-600"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -translate-x-2 top-6 w-4 h-4 rounded-full bg-gray-400 border-4 border-background dark:bg-gray-500 z-10"></div>

                  <Card className="border shadow-none hover:border-gray-400 dark:hover:border-gray-600 transition-colors ml-4 md:ml-0">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="p-2 rounded-lg bg-gray-300 dark:bg-gray-600">
                          <Icon className="h-5 w-5 text-gray-700 dark:text-gray-200" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          <Calendar className="mr-1 h-3 w-3" />
                          {exp.period}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <p className="text-sm text-muted-foreground font-medium">
                        {exp.type}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
