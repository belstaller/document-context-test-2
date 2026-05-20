import { Workflow } from '@/domain/entities/workflow';
import { WorkflowRepository } from '@/domain/repositories/workflow-repository';
import { WorkflowName } from '@/domain/value-objects/workflow-name';
import { runQuery } from '../database/postgres-client';

interface WorkflowRow {
  id: string;
  name: string;
  status: 'draft' | 'active';
  created_at: Date;
}

export class PostgresWorkflowRepository implements WorkflowRepository {
  async save(workflow: Workflow): Promise<void> {
    await runQuery(
      'INSERT INTO workflows (id, name, status, created_at) VALUES ($1, $2, $3, $4)',
      [workflow.id, workflow.name.value, workflow.status, workflow.createdAt],
    );
  }

  async findById(id: string): Promise<Workflow | null> {
    const result = await runQuery<WorkflowRow>(
      'SELECT id, name, status, created_at FROM workflows WHERE id = $1',
      [id],
    );

    const row = result.rows[0];
    return row ? this.toDomain(row) : null;
  }

  async list(): Promise<Workflow[]> {
    const result = await runQuery<WorkflowRow>(
      'SELECT id, name, status, created_at FROM workflows ORDER BY created_at DESC',
    );

    return result.rows.map((row) => this.toDomain(row));
  }

  private toDomain(row: WorkflowRow): Workflow {
    return new Workflow(row.id, new WorkflowName(row.name), row.status, new Date(row.created_at));
  }
}
