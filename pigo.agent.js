// pigo (github.com/smallnest/pigo) is a Go coding agent that reads a TOML
// config: $XDG_CONFIG_HOME/pigo/config.toml, else ~/.config/pigo/config.toml
// (internal/cli/config.FileConfigPath).
//
// pigo keeps named connections — `pigo init` writes exactly the shape below
// for a magpie gateway — and the selected `connection` wins over the top-level
// model/base_url/api_key. So magpie fills the `magpie` connection and selects
// it: whatever else the file holds (theme, tool_profile, hooks, the user's own
// connections) is left alone, and Disconnect puts the previous values back.
//
// `protocol = "openai"` is pigo's Chat Completions wire format, the one the
// gateway serves. Without it pigo guesses a provider from the model id, and
// magpie's ids (deepseek/deepseek-v4-pro, group/gpt) are not in that catalogue.
//
// `ua` is the User-Agent pigo sends ("pigo/<version>"); magpie uses it to
// attribute the gateway's traffic to this agent.
export const agent = {
  id: "pigo",
  name: "pigo",
  icon: "https://raw.githubusercontent.com/smallnest/magpie-pigo/main/icon.svg",
  bin: "pigo",
  config: "~/.config/pigo/config.toml", // toml
  model: "connections.magpie.model",
  // pigo sends "pigo/<version>" as its User-Agent (provider.SetVersion in
  // cmd/pigo/main.go), which is how magpie names it in the usage numbers.
  ua: ["pigo"],
  notice: "pigo reads its config at start-up: start a new session to use magpie's model.",
}

export function connect({ gateway }) {
  return {
    connection: "magpie",
    "connections.magpie.provider": "openai-chat",
    "connections.magpie.base_url": gateway.v1,
    "connections.magpie.api_key": gateway.key,
    "connections.magpie.protocol": "openai",
  }
}
