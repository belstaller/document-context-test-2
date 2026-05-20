export interface CreateWorkflowInputDto {
  name: string;
}

export interface CreateWorkflowOutputDto {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}
