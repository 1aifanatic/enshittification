---
license: cc-by-4.0
pretty_name: The Enshittification Index
language:
  - en
tags:
  - enshittification
  - big tech
  - subscription prices
  - consumer rights
  - open data
size_categories:
  - 1K<n<10K
configs:
  - config_name: changes
    data_files: changes.csv
    default: true
  - config_name: sources
    data_files: sources.csv
  - config_name: prices
    data_files: prices.csv
  - config_name: services
    data_files: services.csv
  - config_name: companies
    data_files: companies.csv
---

# The Enshittification Index

Every price rise, new ad format, paywall, removed feature and API lockdown at the big services, each one dated and backed by a quoted, archived source.

Browse it at [enshittification.peng.ly](https://enshittification.peng.ly), see how it's put together at [NotAFlightRisk/enshittification](https://github.com/NotAFlightRisk/enshittification), and cite it as [10.5281/zenodo.24696126](https://doi.org/10.5281/zenodo.24696126).

## Files

| File            | One row is                 | Columns                                                                                                                                                                                                                                                    |
| --------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `changes.csv`   | a change to a service      | `service`, `id`, `date`, `date_kind` (announced, effective or reported), `effective`, `category`, `severity` (1 to 5), `status`, `title`, `what_changed`, `user_impact`, `regions`, `url` (its page on the site), `sources` (their links, space separated) |
| `sources.csv`   | a source behind a change   | `service`, `change` (the change's `id`), `url`, `publisher`, `kind` (primary, press or pricing-page), `published`, `archive` (a Wayback Machine copy), `quote` (the line that backs up the claim)                                                          |
| `prices.csv`    | a plan's price from a date | `service`, `plan`, `name`, `region` (US or UK), `currency`, `billing` (month or year), `date`, `price`, `change` (the change that set it, empty for the launch price), `source` (for the launch price)                                                     |
| `services.csv`  | a service                  | `service`, `name`, `company`, `url`, `wikipedia`, `crw` (its Consumer Rights Wiki page), `changes` (how many it has)                                                                                                                                       |
| `companies.csv` | a company                  | `id`, `name`, `url`, `wikipedia`                                                                                                                                                                                                                           |

`service` joins every file to `services.csv`, and `company` there joins to `companies.csv`. A change's `id` is only unique within its service, so `sources.csv` and `prices.csv` find theirs in `changes.csv` by `service` and `change` together.

## Updates

The copy on Hugging Face is refreshed with every release of the site, and Zenodo gets a new version once a month if anything's changed.

## Licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), so use it for anything, just credit "The Enshittification Index" with a link to https://enshittification.peng.ly. Quotes in the sources belong to whoever wrote them.

To cite it, use [10.5281/zenodo.24696126](https://doi.org/10.5281/zenodo.24696126), which always points at the latest version.
