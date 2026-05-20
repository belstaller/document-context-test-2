import { Workflow } from '../entities/workflow';

export interface WorkflowRepository {
  save(workflow: Workflow): Promise<void>;
  findById(id: string): Promise<Workflow | null>;
  list(): Promise<Workflow[]>;
}
