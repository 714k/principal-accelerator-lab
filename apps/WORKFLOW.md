# Application build sequence

## 1. Work through the milestones in order

Follow [01](milestones/01-foundations.md) → [02](milestones/02-contracts-and-control.md) → [03](milestones/03-data-and-delivery.md) → [04](milestones/04-retrieval-and-isolation.md) → [05](milestones/05-recovery-and-governance.md). Each milestone covers the next block of ten exercises in all three categories. Within a milestone, the suggested order is Staff → Platform → AI Product. The apps run and are assessed independently.

Start building an app after reading the first related exercises. Complete the remaining exercises as you add their tools to the product. The tenth exercise is a milestone review, not the point at which app work begins.

## 2. Follow the same cycle in each app

1. Open its `README.md` and `BUILD.md`. Run `npm run check` and `npm start` from that app's directory. Confirm that `/health` responds. The initial server is only a scaffold.
2. Define the contracts and test data specified in `BUILD.md`: inputs, outputs, versions, owners, and trust boundaries. Declare budgets before measuring.
3. Implement the first useful feature with local data and behavior tests. Add `npm test` and a TypeScript type check to the package when domain code is introduced; the initial scaffold's `npm run check` only checks syntax. Keep code, dependencies, and data inside the app directory.
4. Apply the tools from the linked exercises. When PostgreSQL, a browser, Kubernetes, or a provider is needed, prepare a disposable environment that the app can start or document without requiring another app in this repository.
5. Run the successful case, specified failure, and recovery with the same workload. Verify that state is preserved and that security and ownership boundaries hold.
6. Save commands, versions, inputs, outputs, observation windows, metrics, and a technical decision in `evidence/`. Set [TRACKER.csv](TRACKER.csv) to `in_progress` when starting and to `done` only when the evidence satisfies the guide and milestone.

## 3. Keep apps independent

Each app has its own `package.json`, port, and guide. Do not import modules from another app or require its database. If you later connect apps, use a versioned API or event and keep local fixtures so each app can run and be tested independently.

Application code, scripts, and evaluations use TypeScript/Node.js. SQL, YAML, and HCL are used only to configure tools that require them. The [nine capstones](../exercises/04-staff-stack-capstones/README.md) follow the five milestones and bring the cross-cutting work together.

[App index](README.md) · [Milestones](milestones/README.md)
