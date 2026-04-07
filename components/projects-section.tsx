'use client';

import { ExternalLink, Github, Image } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'Task Management Dashboard',
    description:
      'A modern task management application with drag-and-drop functionality, real-time updates, and team collaboration features. Includes priority levels, due dates, and progress tracking.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/task-management',
    demo: '',
  },
  {
    title: 'Weather Forecast App',
    description:
      'Interactive weather application providing real-time weather data, 7-day forecasts, and location-based weather alerts. Features beautiful UI with animated weather icons and responsive design.',
    techStack: ['JavaScript', 'API Integration', 'CSS3', 'HTML5'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/weather-app',
    demo: '',
  },
  {
    title: 'Recipe Sharing Platform',
    description:
      'Community-driven recipe sharing platform where users can post, browse, and save recipes. Includes user authentication, rating system, and advanced search with filters.',
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/recipe-platform',
    demo: '',
  },
  {
    title: 'Expense Tracker',
    description:
      'Personal finance management tool for tracking income and expenses with visual analytics. Features budget planning, category management, and monthly financial reports with charts.',
    techStack: ['Python', 'Flask', 'SQLite', 'Chart.js'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/expense-tracker',
    demo: '',
  },
  {
    title: 'Blog Content Management System',
    description:
      'Full-featured CMS for creating and managing blog content with rich text editor, media uploads, and SEO optimization. Includes user roles, comments system, and analytics dashboard.',
    techStack: ['Next.js', 'Tailwind CSS', 'MySQL', 'REST API'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/blog-cms',
    demo: '',
  },
  {
    title: 'Online Quiz Application',
    description:
      'Interactive quiz platform with timed questions, instant feedback, and score tracking. Features multiple question types, difficulty levels, and performance analytics for students.',
    techStack: ['JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
    image: '/placeholder-project.jpg',
    github: 'https://github.com/VinceAvena/quiz-app',
    demo: '',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and personal projects demonstrating various technologies and problem-solving approaches
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="flex flex-col border shadow-none hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
            >
              <CardHeader className="p-0">
                <div className="relative h-48 bg-gray-200 dark:bg-gray-700 rounded-t-lg flex items-center justify-center overflow-hidden">
                  <Image className="h-16 w-16 text-gray-400 dark:text-gray-500" />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex gap-2">
                {project.demo && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1"
                    asChild
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Project
                    </a>
                  </Button>
                )}
                <Button
                  variant={project.demo ? 'outline' : 'default'}
                  size="sm"
                  className="flex-1"
                  asChild
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
