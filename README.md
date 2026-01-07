# Date Dictionary to Day-of-Week Dictionary Converter

## Problem Description

This solution converts a dictionary with date keys (format: YYYY-MM-DD) to a dictionary with day-of-week keys (Mon, Tue, Wed, Thu, Fri, Sat, Sun).

### Requirements

1. **Input**: Dictionary with keys in format YYYY-MM-DD and integer values
2. **Output**: Dictionary with day-of-week keys and integer values

### Rules

1. **Sum values for the same day**: If multiple dates fall on the same day of the week, sum their values
2. **Fill missing days**: For days without any dates, use linear interpolation between surrounding days
   - Find the nearest previous day with a value
   - Find the nearest next day with a value
   - Linearly interpolate between these two values for all missing days in between

### Examples

#### Example 1: All Days Present
```javascript
Input: {
  '2020-01-01': 4,   // Wed
  '2020-01-02': 4,   // Thu
  '2020-01-03': 6,   // Fri
  '2020-01-04': 8,   // Sat
  '2020-01-05': 2,   // Sun
  '2020-01-06': -6,  // Mon
  '2020-01-07': 2,   // Tue
  '2020-01-08': -2   // Wed (sum with 2020-01-01)
}

Output: {
  'Mon': -6,
  'Tue': 2,
  'Wed': 2,    // 4 + (-2) = 2
  'Thu': 4,
  'Fri': 6,
  'Sat': 8,
  'Sun': 2
}
```

#### Example 2: Missing Days (Thu & Fri)
```javascript
Input: {
  '2020-01-01': 6,   // Wed
  '2020-01-04': 12,  // Sat
  '2020-01-05': 14,  // Sun
  '2020-01-06': 2,   // Mon
  '2020-01-07': 4    // Tue
}

Output: {
  'Mon': 2,
  'Tue': 4,
  'Wed': 6,
  'Thu': 8,    // Interpolated between Wed(6) and Sat(12): 6 + (12-6) * 1/3 = 8
  'Fri': 10,   // Interpolated between Wed(6) and Sat(12): 6 + (12-6) * 2/3 = 10
  'Sat': 12,
  'Sun': 14
}
```

## Algorithm

1. **Parse and Sum**: Convert date strings to day-of-week and sum values for the same day
2. **Find Gaps**: Identify consecutive days without values
3. **Linear Interpolation**: For each gap, calculate the interpolated values:
   - `value[i] = startValue + (endValue - startValue) * (i / (numGaps + 1))`
   - Round the result to the nearest integer

## Time Complexity

- **O(n)** where n is the number of date entries in the input dictionary
- The algorithm makes a single pass through the input and a single pass to fill gaps

## Space Complexity

- **O(1)** - Always uses exactly 7 entries (days of the week)

## Usage

```javascript
const solution = require('./solution');

const input = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6
};

const result = solution(input);
console.log(result);
```

## Running Tests

```bash
node test.js
```

## Assumptions

- Input dictionary will have at least Mon & Sun (as stated in the problem)
- Date keys are valid and in the range [1970-01-01..2100-01-01]
- Values are integers in the range [-1,000,000..1,000,000]
