# HW06 - A Week of Reading

This program tracks reading over seven calendar days. The first day starts at
11 pages and the number of pages increases by one each day. Day 4 is a rest
day and is skipped with `continue`.

## Trace table: first three loop steps

| Day | Pages | Running total |
|---:|---:|---:|
| 1 | 11 | 11 |
| 2 | 12 | 23 |
| 3 | 13 | 36 |

## Program results

```text
Weekly reading:
Day 1: 11 pages
Day 2: 12 pages
Day 3: 13 pages
Day 4: rest day
Day 5: 15 pages
Day 6: 16 pages
Day 7: 17 pages
Total pages read: 84
Days with more than 13 pages: 3
Average pages per reading day: 14.00
Days to finish a 200-page book at 15 pages per day: 14
Pages reached: 210
```

The average is calculated over the six days when reading took place
(84 pages divided by 6 reading days). The rest day is not included.

The `while` loop adds 15 pages each day until the total reaches or exceeds
200 pages. After 13 days the total is 195 pages, so one more day is needed:
14 days in total.

## How to run

```bash
node reading.js
```
