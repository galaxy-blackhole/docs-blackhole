# MCP servers

Model Context Protocol servers extend the tool set with processes or services you configure. The
harness connects to them, lists their tools, and exposes those tools to the model.

## Listing

```sh
blackhole mcp
```

Connects every configured server and prints the tools each one offers. A server that fails to
connect is reported rather than silently skipped.

## OAuth servers

An HTTP server declared with `auth: oauth` needs a browser round trip before it will answer:

```sh
blackhole mcp login <server>
blackhole mcp logout <server>
```

Tokens are stored per server and forgotten by `logout`. Stdio servers do not use this path — they
authenticate however their own configuration says.

## Where the tools appear

MCP tools join the same registry as built-in tools, which means:

- A preset that omits the MCP tool namespace will not see them.
- Every call goes through the same permission pipeline as a built-in tool.
- Call and result are logged in pairs like any other tool.

## Source

By default the CLI uses the MCP server copies bundled with the harness. Set `GBH_MCP_SOURCE=npm` to
resolve them from npm instead, which is useful when you want a newer server than the bundled one.