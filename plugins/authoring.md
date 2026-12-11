# Write a plugin

A plugin is small. The packaging around it is what needs care, because the harness will mount it into
a running tree.

## The smallest possible plugin

```js
export const name = 'hello-plugin'

export function apply() {
  console.log('[hello-plugin] loaded')
}
```

`apply` receives `(ctx, config)`. Use `ctx` to reach services and register effects; use `config` for
validated settings.

## Two forms, never mixed

| Form | Shape | When |
| --- | --- | --- |
| Function plugin | Named exports `name`, `inject`, `Config`, `apply`, **no default export** | Most plugins |
| Service plugin | Default export of a class extending `Service` | When owning a `ctx.<key>` |

Mixing them makes the loader discard the function plugin's namespace. Pick one.

## Declaring dependencies

```js
export const name = 'my-tool'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'read_file',
    description: 'Read a file from disk.',
    parameters: { path: { type: 'string', required: true, description: 'Absolute path' } },
    output: { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value }] },
    async execute(args, exec) {
      // args is typed; honour exec.signal
      return await readSomehow(args.path, exec.signal)
    },
  }))
}
```

`inject` decides load order: the loader mounts something providing `tools` before your plugin runs.
Registration is an effect — disposing the fiber unregisters the tool.

Reach optional services with `ctx.get('name')`, not `ctx.name`. The property proxy depends on
topology; `ctx.get` reads the global service store.

## Package layout

```
packages/<group>/<pkg>/
├── package.json      # main, types, exports, files
├── tsconfig.json     # extends tsconfig.base.json
├── src/index.ts      # the plugin
├── locale/en.json    # meta.title, meta.description, meta.detail
├── locale/vi.json
└── README.md
```

Manifest requirements:

- `type: "module"`, `main: "lib/index.js"`, `types: "lib/types/index.d.ts"`
- `exports["."]` with both `types` and `default`
- The framework in **both** `peerDependencies` and `devDependencies`, same range
- `files` listing exactly what you publish
- Internal imports spell out `.ts`: `export * from './types.ts'`

Register the package in exactly one aggregate — `tsconfig.host.json` or `tsconfig.client.json` —
never both.

## Shipping it as a bundle

A plugin alone does not activate. To make it installable and switchable, publish a bundle manifest:

```
hello-plugin/
├── package.json
├── cordis.patch.yml
└── index.js
```

```json
{
  "name": "gbh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "gbh": { "bundle": { "patch": "./cordis.patch.yml" } }
}
```

```yaml
# cordis.patch.yml — refer to the package by name, not by source path
- insert:
    - id: hello
      name: gbh-hello-plugin
```

## Trying it without publishing

Point an overlay at your file with an absolute path:

```sh
gbh --profile web --patch /absolute/path/to/hello.patch.yml
```

Or install it into a profile:

```sh
gbh plugin --profile demo add ./hello-plugin
gbh --profile demo --dump-config      # verify the rows appear
```

## Rules the harness enforces

- **Model-visible means logged.** If it reaches a model request, it needs a session event.
- **Declare your event types.** Adding a `SessionEventMap` member requires regenerating the
  persistence catalogue; an undeclared type makes every log containing it unreadable.
- **No module-level mutable state.** Hang shared state on a service or an instance.
- **Bounds apply to the whole result**, including wrappers — test tiny and exact limits.
- **Business rules get their own package.** A dispatch layer carries orchestration, not policy.

## Gates to run before publishing

```sh
pnpm run typecheck
pnpm run lint
pnpm run build
pnpm run doc-sync
```
