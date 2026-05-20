import { ListWorkflowsOutputItemDto } from '../dto/list-workflows-dto';
import { WorkflowRepository } from '@/domain/repositories/workflow-repository';

export class ListWorkflowsUseCase {
  constructor(private readonly workflowRepository: WorkflowRepository) {}

  async execute(): Promise<ListWorkflowsOutputItemDto[]> {
    const workflows = await this.workflowRepository.list();

    return workflows.map((workflow) => ({
      id: workflow.id,
      name: workflow.name.value,
      status: workflow.status,
      createdAt: workflow.createdAt.toISOString(),
    }));
  }
}
