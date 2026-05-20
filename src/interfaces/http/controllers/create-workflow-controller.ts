import { CreateWorkflowUseCase } from '@/application/use-cases/create-workflow-use-case';

export class CreateWorkflowController {
  constructor(private readonly createWorkflowUseCase: CreateWorkflowUseCase) {}

  async handle(input: unknown) {
    if (!input || typeof input !== 'object' || !("name" in input) || typeof input.name !== 'string') {
      return {
        status: 400,
        body: { message: 'Invalid request payload.' },
      };
    }

    const workflow = await this.createWorkflowUseCase.execute({ name: input.name });

    return {
      status: 201,
      body: workflow,
    };
  }
}
