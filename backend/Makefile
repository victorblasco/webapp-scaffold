include .env
export

ARGS := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))

CYAN_COLOR=\033[0;36m
YELLOW_COLOR=\033[0;33m
NO_COLOR=\033[0m

run server s:
	@echo "$(CYAN_COLOR)==> Starting rails server...$(NO_COLOR)"
	docker-compose up --build api

setup:
	@echo "$(CYAN_COLOR)==> Creating, migrating and seeding the database...$(NO_COLOR)"
	docker-compose run --build --rm api rake db:create db:migrate db:seed

stop:
	@echo "$(CYAN_COLOR)==> Stopping containers...$(NO_COLOR)"
	docker-compose stop

dbconsole dbc:
	@echo "$(CYAN_COLOR)==> Starting database console...$(NO_COLOR)"
	docker-compose exec db psql -d webapp_scaffold_development -U $(DB_USER)

console c:
	@echo "$(CYAN_COLOR)==> Starting rails console...$(NO_COLOR)"
	docker-compose run --rm api rails console

migrate dbmigrate:
	@echo "$(CYAN_COLOR)==> Running database migrations...$(NO_COLOR)"
	docker-compose run --rm api rake db:migrate

seed dbseed:
	@echo "$(CYAN_COLOR)==> Running database seeds...$(NO_COLOR)"
	docker-compose run --rm api rake db:seed

rspec test:
	@echo "$(CYAN_COLOR)==> Running tests...$(NO_COLOR)"
	docker-compose run --rm api sh -c "rake db:test:prepare && rspec $(ARGS)"

rails:
	@echo "$(YELLOW_COLOR)==> Execute custom rails command...$(NO_COLOR)"
	docker-compose run --rm api rails $(ARGS)

rake:
	@echo "$(YELLOW_COLOR)==> Execute custom rake command...$(NO_COLOR)"
	docker-compose run --rm api rake $(ARGS)

# Catch-all so extra arguments (e.g. spec paths) aren't treated as targets
%:
	@:
