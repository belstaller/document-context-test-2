import { NextRequest, NextResponse } from 'next/server';
import { createWorkflowControllers } from '../../factories/workflow-factory';

export async function GET() {
  const { listWorkflowsController } = createWorkflowControllers();
  const response = await listWorkflowsController.handle();

  return NextResponse.json(response.body, { status: response.status });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { createWorkflowController } = createWorkflowControllers();
  const response = await createWorkflowController.handle(body);

  return NextResponse.json(response.body, { status: response.status });
}
