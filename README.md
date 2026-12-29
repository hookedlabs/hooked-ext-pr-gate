# PR approval gate for hooked

A [hooked](https://github.com/hookedlabs/hooked) extension. Install it from the Store tab of the
Extensions page, or with Install from git and `https://github.com/hookedlabs/hooked-ext-pr-gate`.


Before `gh pr create`, the session calls `request_pr_approval`: the request shows up as a card in the
session and in the desktop app's PR window, where you check the repo, the branch and the changes,
edit the title and the description, then open, draft or deny the PR. The first answer wins.

Works for Claude Code, pi and ACP sessions. The gate applies while the extension and its setting
(PR gate, on by default) are both on, from the session's next launch or resume.

Contributing: see [AGENTS.md](AGENTS.md).

## Develop

```bash
npm test                                  # the tool, the instructions and the setting
HOOKED_CHECKOUT=../hooked npm run check   # loads the extension into a real hooked
```

## Versions

A release is a tag `vX.Y.Z` on `main`, with the same version in `extension.json`.
