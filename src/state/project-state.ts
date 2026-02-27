import { Project, ProjectStatus } from '../models/project';
//import {  } from

type Listner<T> = (items: T[]) => void;

//------------------------------------State Base class----------------------------------------------
//--------------------------------------------------------------------------------------------------
export class State<T> {
  protected listners: Listner<T>[] = [];

  addListner(listnerFun: Listner<T>) {
    this.listners.push(listnerFun);
  }
}

//------------------------------------Project State Management  (Singleton) ------------------------
//--------------------------------------------------------------------------------------------------
class ProjectState extends State<Project> {
  private projects: Project[] = [];
  private static instance: ProjectState;

  private constructor() {
    super();
  }

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new ProjectState();
    return this.instance;
  }

  addProject(title: string, description: string, numOfPeople: number) {
    const newProject = new Project(Math.random().toString(), title, description, numOfPeople, ProjectStatus.Active);

    this.projects.push(newProject);

    this.updateListners();
  }

  moveProject(projectId: string, newStatus: ProjectStatus) {
    const project = this.projects.find((prj) => prj.id === projectId);

    if (project && project.status !== newStatus) {
      project.status = newStatus;
      this.updateListners();
    }
  }

  private updateListners() {
    for (const listnerFn of this.listners) {
      listnerFn(this.projects.slice()); // it is a copy of the array projects
    }
  }
}

export const projectState = ProjectState.getInstance();
