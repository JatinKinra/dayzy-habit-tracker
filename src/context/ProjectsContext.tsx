import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project, ProjectTask } from '../types';

interface ProjectsContextType {
  projects: Project[];
  updateProject: (projectId: number, updatedProject: Project) => void;
  deleteProject: (projectId: number) => void;
  addProject: (project: Project) => void;
  updateProjectTask: (projectId: number, taskId: number, completed: boolean) => void;
  addProjectTask: (projectId: number, task: ProjectTask) => void;
  deleteProjectTask: (projectId: number, taskId: number) => void;
}

const ProjectsContext = createContext<ProjectsContextType | undefined>(undefined);

interface ProjectsProviderProps {
  children: ReactNode;
}

export const ProjectsProvider: React.FC<ProjectsProviderProps> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: 'Guddu Marriage',
      description: 'Planning tasks for Guddu\'s wedding celebration',
      color: 'primary',
      tasks: [
        { id: 1, title: 'Book wedding venue', completed: true },
        { id: 2, title: 'Send invitations', completed: true },
        { id: 3, title: 'Order wedding cake', completed: false },
        { id: 4, title: 'Arrange decorations', completed: false },
        { id: 5, title: 'Finalize catering menu', completed: false },
      ],
    },
    {
      id: 2,
      name: 'Home Renovation',
      description: 'Kitchen and living room makeover project',
      color: 'accent',
      tasks: [
        { id: 6, title: 'Get contractor quotes', completed: true },
        { id: 7, title: 'Choose paint colors', completed: false },
        { id: 8, title: 'Order new appliances', completed: false },
      ],
    },
  ]);

  const updateProject = (projectId: number, updatedProject: Project) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId ? updatedProject : project
      )
    );
  };

  const deleteProject = (projectId: number) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
  };

  const addProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const updateProjectTask = (projectId: number, taskId: number, completed: boolean) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.map(task =>
                task.id === taskId ? { ...task, completed } : task
              ),
            }
          : project
      )
    );
  };

  const addProjectTask = (projectId: number, task: ProjectTask) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: [...project.tasks, task],
            }
          : project
      )
    );
  };

  const deleteProjectTask = (projectId: number, taskId: number) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.filter(task => task.id !== taskId),
            }
          : project
      )
    );
  };

  const value: ProjectsContextType = {
    projects,
    updateProject,
    deleteProject,
    addProject,
    updateProjectTask,
    addProjectTask,
    deleteProjectTask,
  };

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
};

export const useProjects = (): ProjectsContextType => {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }
  return context;
}; 