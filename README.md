# Historical COVID-19 Map

Interactive map of COVID-19 cases and deaths by US county, US state and country, January 2020 to March 2023. Live at https://covid19.kevinvanleer.com.

Data is served by the [coviddata](https://github.com/kevinvanleer/coviddata) API.

## Development

Requires Node 26 and Yarn 1.

```
yarn
yarn dev
```

`yarn dev` proxies `/api` and `/resources` to the production API. To use a local API instead, run `API_URL=http://localhost:3003 yarn dev`.

| Command | |
|---|---|
| `yarn build` | Production build to `dist/` |
| `yarn preview` | Serve `dist/` |
| `yarn test` | Vitest |
| `yarn lint`, `yarn lint:css` | ESLint, Stylelint |
| `yarn storybook` | Storybook on port 9009 |

Pushes to `main` deploy to Vercel.

## Data sources

- US cases and deaths: [The New York Times](https://github.com/nytimes/covid-19-data)
- Global cases and deaths: [World Health Organization](https://covid19.who.int/)
- US county population: [US Census Bureau 2019 estimates](https://www2.census.gov/programs-surveys/popest/datasets/2010-2019/counties/totals/co-est2019-alldata.csv)
- Country population: [World Bank](https://data.worldbank.org/indicator/SP.POP.TOTL)
- US boundaries: [US Census 2010 GeoJSON](https://eric.clst.org/tech/usgeojson/)
- Country boundaries: [Data Packaged Core Datasets](https://github.com/datasets/geo-countries)

## References

- [Ballotpedia: status of lockdown and stay-at-home orders, 2020](https://ballotpedia.org/Status_of_lockdown_and_stay-at-home_orders_in_response_to_the_coronavirus_(COVID-19)_pandemic,_2020)
