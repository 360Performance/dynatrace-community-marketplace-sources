# Dynatrace Community Marketplace: curated sources

The list of GitHub organisations, users and repositories that the
[Dynatrace Community Marketplace](https://github.com/360Performance/dynatrace-community-marketplace)
offers to its users. Each entry is a **source** that the Marketplace scans for community apps.

Entries are **off by default** for users. They switch a source on in the Marketplace, and can add an
access token to it if the source is private. The Marketplace reads `sources.json` from the `main`
branch of this repository.

## Format

```json
{
  "schemaVersion": 1,
  "sources": [
    {
      "url": "https://github.com/example-org",
      "description": "Apps by Example Org",
      "enabled": true,
      "private": false
    }
  ]
}
```

| Field | Required | Meaning |
| --- | --- | --- |
| `url` | yes | `https://github.com/owner` for an organisation or user, or `https://github.com/owner/repository` for one repository. No trailing slash. |
| `description` | no | What the source provides, up to 200 characters. |
| `enabled` | no, default `true` | The maintainers' switch. `false` withdraws the source from all users without deleting the entry. |
| `private` | no, default `false` | `true` if users need an access token to scan it. The Marketplace then tells them. |

Never put tokens or other secrets in this repository. Users enter their own access token in the
Marketplace.

## Changing the list

Open a pull request. The `Validate` check must pass; you can run it locally with
`node scripts/validate.mjs`. Protect `main` with required reviews: a source listed here is
effectively endorsed, and users can install apps from it with one click.

A user can only change the access token of a curated source, not its link.
