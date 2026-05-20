import { randomUUID } from 'crypto';
import { WorkflowIdGenerator } from '@/domain/services/workflow-id-generator';

export class UuidWorkflowIdGenerator implements WorkflowIdGenerator {
  generate(): string {
    return randomUUID();
  }
}
