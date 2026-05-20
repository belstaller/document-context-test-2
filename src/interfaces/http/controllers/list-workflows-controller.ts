import { ListWorkflowsUseCase } from '@/application/use-cases/list-workflows-use-case';

export class ListWorkflowsController {
  constructor(private readonly listWorkflowsUseCase: ListWorkflowsUseCase) {}

  async handle() {
    const workflows = await this.listWorkflowsUseCase.execute();

    return {
      status: 200,
      body: workflows,
    };
  }
}
