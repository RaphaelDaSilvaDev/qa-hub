import httpx

from async_job_service.core.config import settings
from async_job_service.queues.schemas import ExecutionUpdate


async def update_execution_status(execution_id, data: ExecutionUpdate):
	payload = data.model_dump(exclude_none=True)
	url = f'{settings.change_status_route}/{execution_id}'
	try:
		async with httpx.AsyncClient() as client:
			response = await client.patch(url, json=payload, headers={'X-API-KEY': settings.service_token})

			response.raise_for_status()
			print(f'✅ Status atualizado no NestJS: {response.status_code}')
	except httpx.HTTPStatusError as e:
		print(f'❌ Erro de status na API: {e.response.text}')
	except Exception as e:
		print(f'Error ao notificar backend: {e}')
