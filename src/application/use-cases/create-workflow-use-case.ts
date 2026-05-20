import { CreateWorkflowInputDto, CreateWorkflowOutputDto } from '../dto/create-workflow-dto';
import { Workflow } from '@/domain/entities/workflow';
import { WorkflowRepository } from '@/domain/repositories/workflow-repository';
import { WorkflowIdGenerator } from '@/domain/services/workflow-id-generator';
import { WorkflowName } from '@/domain/value-objects/workflow-name';

export class CreateWorkflowUseCase {
  constructor(
    private readonly workflowRepository: WorkflowRepository,
    private readonly workflowIdGenerator: WorkflowIdGenerator,
  ) {}

  async execute(dto: CreateWorkflowInputDto): Promise<CreateWorkflowOutputDto> {
    const workflow = new Workflow(
      this.workflowIdGenerator.generate(),
      new WorkflowName(dto.name),
      'draft',
      new Date(),
    );

    await this.workflowRepository.save(workflow);

    return {
      id: workflow.id,
      name: workflow.name.value,
      status: workflow.status,
      createdAt: workflow.createdAt.toISOString(),
    };
  }
}
