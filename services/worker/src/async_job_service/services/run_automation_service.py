import asyncio
import shlex
import subprocess
import time
from datetime import datetime
from pathlib import Path

from async_job_service.core.config import settings
from async_job_service.queues.schemas import ExecutionStatus, ExecutionUpdate, RunAutomation
from async_job_service.services.update_execution_status_service import update_execution_status


async def execute_automation(job: RunAutomation):
	execution_id = job.id

	try:
		await update_execution_status(execution_id, ExecutionUpdate(status=ExecutionStatus.RUNNING))
		timestamp = datetime.now().strftime('%Y-%m-%d_%H-%M-%S')

		path = Path(settings.results_base_path) / job.automation_name / timestamp
		path.mkdir(parents=True, exist_ok=True)

		command_list = ['robot']
		command_list.extend(['--outputdir', str(path)])
		command_list.extend(shlex.split(f'{job.command}'))

		print(f'🚀 Executando comando parseado: {command_list}')
		start_time = time.time()
		result = await asyncio.to_thread(subprocess.run, command_list, capture_output=True, text=True)
		end_time = time.time()
		duration_seconds = round(end_time - start_time, 2)

		if result.returncode == 0:
			await update_execution_status(
				execution_id,
				ExecutionUpdate(
					status=ExecutionStatus.SUCCESS, logFilePath=f'{path}/log.html', durationTime=duration_seconds
				),
			)
			print('✅ Automação concluída com sucesso!')
		else:
			await update_execution_status(
				execution_id,
				ExecutionUpdate(
					status=ExecutionStatus.ERROR, logFilePath=f'{path}/log.html', durationTime=duration_seconds
				),
			)
			print(f'❌ Falha na automação: {result}')
	except Exception as e:
		await update_execution_status(execution_id, ExecutionUpdate(status=ExecutionStatus.ERROR))
		print(f'❌ Falha crítica ao processar comando: {e}')
