from pydantic_settings import BaseSettings


class Settings(BaseSettings):
	rabbitmq_url: str
	automation_execute_queue: str
	automation_execute_queue_dlq: str
	automation_execute_exchange_dlx: str
	change_status_route: str
	service_token: str
	results_base_path: str

	class Config:
		env_file = '.env'


settings = Settings()
