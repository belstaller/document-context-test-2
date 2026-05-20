async function getWorkflows() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const response = await fetch(`${baseUrl}/api/workflows`, { cache: 'no-store' });

  if (!response.ok) {
    return [] as Array<{ id: string; name: string; status: string; createdAt: string }>;
  }

  return response.json();
}

export default async function HomePage() {
  const workflows = await getWorkflows();

  return (
    <main>
      <h1>workflow test</h1>
      <p>Next.js + PostgreSQL + Python microservices boilerplate following Clean Architecture.</p>
      <div className="card">
        <h2>Workflows</h2>
        {workflows.length === 0 ? (
          <p>No workflows yet. Use the API to create one.</p>
        ) : (
          <ul>
            {workflows.map((workflow) => (
              <li key={workflow.id}>
                {workflow.name} — {workflow.status}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
