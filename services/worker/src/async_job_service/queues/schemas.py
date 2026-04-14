from enum import Enum
from typing import Optional

from pydantic import BaseModel


class RunAutomation(BaseModel):
	type: str = 'run_automation'
	id: str
	automation_name: str
	command: str

	def __init__(self, **data):
		super().__init__(**data)


class ExecutionStatus(str, Enum):
	PENDING = 'PENDING'
	RUNNING = 'RUNNING'
	SUCCESS = 'SUCCESS'
	ERROR = 'ERROR'
	CANCELED = 'CANCELED'


class ExecutionUpdate(BaseModel):
	status: ExecutionStatus
	logFilePath: Optional[str] = None
	durationTime: Optional[float] = 0.0
