# Project architecture

- Compute block-time chart data in the public chart endpoint from ISK block headers, not in the browser, so all chart windows share the same bounded sampling and cache behavior.