import { expect, test } from "bun:test"
import { agent, connect } from "./pigo.agent.js"

const gateway = { url: "http://127.0.0.1:8080", v1: "http://127.0.0.1:8080/v1", key: "gw-key" }

test("declares an agent magpie can wire", () => {
  expect(agent.id).toBe("pigo")
  expect(agent.bin).toBe("pigo")
  expect(agent.config).toBe("~/.config/pigo/config.toml")
  // the model lives in the connection pigo selects, not at the top level,
  // because a named connection wins over the top-level keys.
  expect(agent.model).toBe("connections.magpie.model")
  // magpie attributes the gateway's traffic to this agent by its User-Agent.
  expect(agent.ua).toEqual(["pigo"])
})

test("connect points pigo's magpie connection at the gateway", () => {
  expect(connect({ gateway, model: "deepseek/deepseek-v4-pro" })).toEqual({
    connection: "magpie",
    "connections.magpie.provider": "openai-chat",
    "connections.magpie.base_url": "http://127.0.0.1:8080/v1",
    "connections.magpie.api_key": "gw-key",
    // pigo's bare "openai" is Chat Completions, what the gateway serves
    "connections.magpie.protocol": "openai",
  })
})

test("connect needs only the gateway", () => {
  expect(() => connect({ gateway })).not.toThrow()
  expect(Object.keys(connect({ gateway })).sort()).toEqual([
    "connection",
    "connections.magpie.api_key",
    "connections.magpie.base_url",
    "connections.magpie.protocol",
    "connections.magpie.provider",
  ])
})
