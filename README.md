# Boundless

An animated guide to browser usage over time. The chart shows monthly browser market-share data from August 2016 through December 2026, with each browser represented by a colored segment.

## Data source

Browser market-share data was sourced from [StatCounter Global Stats](https://gs.statcounter.com/browser-market-share#monthly-201608-202612) and is embedded directly in `js/data.js`.

The dataset covers **August 2016 through December 2026**: 125 monthly rows, with one row per month.

## Data format

The `data` array in `js/data.js` stores one row per month. Each row contains seven browser market-share values, ordered as follows:

1. Chrome
2. Safari
3. Firefox
4. Opera
5. Samsung Internet
6. Edge
7. Android

Values are expressed as percentages. The first row represents August 2016, and each subsequent row represents the following month.

## Run locally

This is a static website and does not require a build step or package installation.

1. From the project directory, start a local web server:

   ```bash
   python3 -m http.server 8000
   ```

2. Open [http://localhost:8000](http://localhost:8000) in your browser.

The page loads D3.js and the Space Grotesk font from external CDNs, so an internet connection is required.

## Built with

- HTML
- CSS
- [D3.js v7](https://d3js.org/)

## Project structure

```text
boundless/
├── boundless-logo.svg   # Project logo
├── index.html           # Page markup and external D3.js include
├── style.css            # Layout, colors, and styling
└── js/
    ├── data.js          # Monthly browser-usage values
    └── script.js        # D3.js chart and animation
```
