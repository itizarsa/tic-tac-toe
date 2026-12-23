import * as Cloudflare from "@alchemy.run/cloudflare"
import * as Alchemy from "alchemy"
import * as Effect from "effect/Effect"

const ACCOUNT_ID = "9e844c5a52252b9b8acf442810977400"
const ZONE_ID = "61db4114cd8c331ade12af6e89e16e18" // arshath.me
const HOST = "ttt.arshath.me"

/** Direct-upload Pages project; `bun run deploy` uploads ./public after this stack deploys. */
export default Alchemy.Stack(
  "tic-tac-toe",
  { providers: Cloudflare.providers(), state: Cloudflare.state({ accountId: ACCOUNT_ID }) },
  Effect.gen(function* () {
    const project = yield* Cloudflare.Pages.Project("Site", { name: "arshath-tic-tac-toe", productionBranch: "main" })
    yield* Cloudflare.Pages.Domain("Domain", { projectName: project.name, name: HOST })
    yield* Cloudflare.DNS.Record("Cname", {
      zoneId: ZONE_ID,
      name: HOST,
      type: "CNAME",
      content: project.subdomain,
      proxied: true
    })
    return { subdomain: project.subdomain }
  })
)
