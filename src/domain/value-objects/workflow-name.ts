export class WorkflowName {
  public readonly value: string;

  constructor(value: string) {
    const normalized = value.trim();

    if (normalized.length < 3 || normalized.length > 120) {
      throw new Error('Workflow name must be between 3 and 120 characters.');
    }

    this.value = normalized;
  }

  equals(other: WorkflowName): boolean {
    return this.value === other.value;
  }
}
