from fastapi import FastAPI

app = FastAPI(title='workflow-test-python-worker')


@app.get('/health')
def health() -> dict[str, str]:
    return {'status': 'ok'}


@app.post('/tasks/process')
def process_task(payload: dict) -> dict:
    return {
        'message': 'Task accepted',
        'received': payload,
    }
