# 002. API, data and distributed contracts

- **Track:** Staff stack integration capstone
- **Status:** pending; no implementation or evidence is supplied
- **Prerequisites:** [01/003](../../01-principal-devops-platform-cicd/003-platform-contracts-and-apis/README.md) · [01/046](../../01-principal-devops-platform-cicd/046-reliable-asynchronous-processing/README.md) · [02/017](../../02-principal-frontend-architecture/017-federated-graphql-and-clients/README.md) · [03/027](../../03-principal-ai-systems-llmops/027-hybrid-search/README.md)

## Purpose

Deliver one versioned API and event flow over a transactional database, cache, object store, queue and search index while preserving tenant boundaries.

## Stack

- TypeScript/Node.js HTTP API and GraphQL
- PostgreSQL and SQL
- Redis cache
- MinIO/S3 object storage
- NATS/RabbitMQ messaging
- OpenSearch/Elasticsearch search

## Tools

- HTTP
- REST
- GraphQL
- JSON Schema
- event contracts
- PostgreSQL
- SQL
- Redis
- object storage
- MinIO
- S3
- queue
- NATS
- RabbitMQ
- search
- OpenSearch
- Elasticsearch
- Docker Compose
- k6
- load testing
- contract testing
- integration testing

Every listed item requires a concrete command or reviewed artifact in [SPEC.md](SPEC.md); naming it is insufficient. Local containers, fixtures and test accounts keep the exercise reproducible. Commands shown below validate the catalog, not your implementation.

## Build

1. Expose the same owned record through REST and GraphQL with a versioned JSON Schema; persist writes and an outbox event in one PostgreSQL transaction.
2. Consume events idempotently into Redis, object storage and a search index; implement ownership checks at every read boundary.
3. Run a load test and record p50/p95, errors, queue depth, cache hit rate and index lag under a declared budget.

Create the implementation under this exercise directory. Add scripts or a Makefile that a second engineer can run from a fresh checkout. Keep secrets and private data out of the repository.

## Failure and recovery

- **Inject:** Duplicate and reorder a message, deny object-store access and remove a GraphQL field still used by a consumer.
- **Recover:** Replay from the outbox, rebuild the index and restore a compatible API version without losing or duplicating records.

## Expected result

The SQL ledger and API agree on record count; retries create one effect, unauthorized reads return no data, and a failed contract blocks release.

## Verification and evidence

From the repository root, verify the catalog first:

```bash
npm ci
npm run validate
```

Then run the commands you created for this capstone. Save tool versions, exact inputs, commands, observation windows, passing output, failing output and recovery output in an `evidence/` directory. Complete [SPEC.md](SPEC.md) with owners, budgets, alternatives and links to those files. A README or fixture alone does not meet the acceptance criteria.

[Capstone index](../README.md) · [TypeScript track](../../README.md)
