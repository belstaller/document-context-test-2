import { CreateWorkflowUseCase } from '@/application/use-cases/create-workflow-use-case';
import { ListWorkflowsUseCase } from '@/application/use-cases/list-workflows-use-case';
import { PostgresWorkflowRepository } from '@/infrastructure/repositories/postgres-workflow-repository';
import { UuidWorkflowIdGenerator } from '@/infrastructure/services/uuid-workflow-id-generator';
import { CreateWorkflowController } from '../controllers/create-workflow-controller';
import { ListWorkflowsController } from '../controllers/list-workflows-controller';

export function createWorkflowControllers() {
  const repository = new PostgresWorkflowRepository();
  const idGenerator = new UuidWorkflowIdGenerator();

  return {
    createWorkflowController: new CreateWorkflowController(
      new CreateWorkflowUseCase(repository, idGenerator),
    ),
    listWorkflowsController: new ListWorkflowsController(new ListWorkflowsUseCase(repository)),
  };
}
