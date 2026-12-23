SHELL := /bin/bash
.DEFAULT_GOAL := help

PNPM ?= pnpm
CMS_SRC ?= ../www.websoft9.com/cms
NAME ?=
FORCE ?= 0

CLOUDFLARE_ENV := set -a && . $(CURDIR)/.secrets/.env.cloudflare && set +a
CLOUDFLARE_REQUIRED := @test -f .secrets/.env.cloudflare || (echo "Missing .secrets/.env.cloudflare; run: make connector NAME=cloudflare"; exit 1)

.PHONY: help install dev storybook prepare test e2e build deploy serve consumer bundle \
	changeset release cms check-cms connectors connector clean

##@ Help
help: ## Show available commands
	@printf "\033[1mWebsoft9 Design System\033[0m · \033[36mmake\033[0m <command> [VAR=value]\n"
	@awk 'BEGIN {FS = ":.*?## "} \
		/^##@/ { printf "\n\033[1;35m▸ %s\033[0m\n", substr($$0, 5); next } \
		/^[a-zA-Z0-9_-]+:.*?## / { printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
	@printf "\n  Connector example: \033[2mmake connector NAME=cloudflare\033[0m\n"

##@ Development
install: ## Install workspace dependencies
	$(PNPM) install

dev: ## Start local documentation site (http://localhost:3000)
	$(PNPM) dev

storybook: ## Start Storybook component explorer (http://localhost:6006)
	$(PNPM) storybook

prepare: ## Generate tokens, package builds and registry entries
	$(PNPM) prepare:site

##@ Quality
test: ## Generate assets, type-check, validate registry and run unit tests
	$(PNPM) test

e2e: ## Run browser, accessibility and visual regression tests
	$(PNPM) e2e

##@ Build & Release
build: ## Build static documentation site and Storybook
	$(PNPM) build

deploy: ## Build and deploy static assets to Cloudflare Worker (rackit)
	$(CLOUDFLARE_REQUIRED)
	$(PNPM) build
	$(CLOUDFLARE_ENV) && $(PNPM) run deploy

serve: ## Preview the exported documentation site (http://localhost:4173)
	$(PNPM) exec serve apps/docs/out -l 4173

consumer: ## Pack packages and verify them in an isolated consumer project
	$(PNPM) consumer

bundle: ## Package the static site and local installation kit in dist/
	$(PNPM) bundle

changeset: ## Create a changeset for public package changes
	$(PNPM) changeset

release: ## Test and publish packages through Changesets
	$(PNPM) release

##@ Website Integration
cms: ## Generate website integration files from the website CMS source
	$(PNPM) cms $(CMS_SRC)

check-cms: ## Check generated website TSX syntax and responsive styles
	$(PNPM) check:cms

##@ Connectors
connectors: ## List external app connectors and their local status
	@for f in config/connectors/*.env; do \
		[ -e "$$f" ] || continue; \
		name=$$(basename "$$f" .env); \
		if [ -f ".secrets/.env.$$name" ]; then state="created (.secrets/.env.$$name)"; else state="not created"; fi; \
		printf "  %-12s %s\n" "$$name" "$$state"; \
	done

connector: ## Create connector env file(s): make connector NAME=cloudflare|npm|github|all
	@set -e; \
	list_connectors() { \
		for f in config/connectors/*.env; do \
			[ -e "$$f" ] || continue; \
			basename "$$f" .env; \
		done; \
	}; \
	create_one() { \
		name="$$1"; \
		template="config/connectors/$$name.env"; \
		target=".secrets/.env.$$name"; \
		if [ ! -f "$$template" ]; then \
			echo "Unknown connector: $$name"; \
			echo "Available connectors:"; \
			list_connectors | sed 's/^/  /'; \
			exit 1; \
		fi; \
		mkdir -p .secrets; \
		if [ -f "$$target" ] && [ "$(FORCE)" != "1" ]; then \
			echo "Already exists: $$target (use FORCE=1 to overwrite)"; \
			return 0; \
		fi; \
		cp "$$template" "$$target"; \
		echo "Created $$target"; \
	}; \
	if [ -z "$(NAME)" ]; then \
		echo "Usage: make connector NAME=<connector|all>"; \
		echo "Available connectors:"; \
		list_connectors | sed 's/^/  /'; \
		exit 1; \
	fi; \
	if [ "$(NAME)" = "all" ]; then \
		for f in config/connectors/*.env; do \
			[ -e "$$f" ] || continue; \
			create_one "$$(basename "$$f" .env)"; \
		done; \
	else \
		create_one "$(NAME)"; \
	fi; \
	echo "Fill in the environment variables. These files are ignored by .gitignore; do not commit them."

##@ Cleanup
clean: ## Remove local build outputs, test artifacts and generated package builds
	rm -rf apps/docs/out apps/docs/.next apps/docs/public dist test-results playwright-report \
		packages/ui/dist packages/components/dist packages/blocks/dist
