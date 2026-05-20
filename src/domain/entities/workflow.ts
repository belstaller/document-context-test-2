import { WorkflowName } from '../value-objects/workflow-name';

export type WorkflowStatus = 'draft' | 'active';

export class Workflow {
  constructor(
    public readonly id: string,
    public readonly name: WorkflowName,
    public readonly status: WorkflowStatus,
    public readonly createdAt: Date,
  ) {
    if (!id.trim()) {
      throw new Error('Workflow id is required.');
    }
  }

  activate(): Workflow {
    if (this.status === 'active') {
      return this;
    }

    return new Workflow(this.id, this.name, 'active', this.createdAt);
  }
}
