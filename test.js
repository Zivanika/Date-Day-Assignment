const solution = require('./solution');

function testCase(name, input, expected) {
  console.log(`\nTest: ${name}`);
  console.log('Input:', JSON.stringify(input));
  
  const result = solution(input);
  console.log('Output:', JSON.stringify(result));
  console.log('Expected:', JSON.stringify(expected));
  
  let passed = true;
  for (const day of Object.keys(expected)) {
    if (result[day] !== expected[day]) {
      passed = false;
      console.log(`❌ FAILED: ${day} - Expected ${expected[day]}, got ${result[day]}`);
    }
  }
  
  if (passed) {
    console.log('✅ PASSED');
  }
  return passed;
}

// Test 1: Example from the problem (all days present)
// Dates: 2020-01-01=Wed, 02=Thu, 03=Fri, 04=Sat, 05=Sun, 06=Mon, 07=Tue, 08=Wed
console.log('\n========== Test 1: All days present (from problem) ==========');
testCase(
  'Example 1 - All days present',
  {
    '2020-01-01': 4,   // Wed: 4
    '2020-01-02': 4,   // Thu: 4
    '2020-01-03': 6,   // Fri: 6
    '2020-01-04': 8,   // Sat: 8
    '2020-01-05': 2,   // Sun: 2
    '2020-01-06': -6,  // Mon: -6
    '2020-01-07': 2,   // Tue: 2
    '2020-01-08': -2   // Wed: -2 (total Wed = 4 + (-2) = 2)
  },
  {
    'Mon': -6,
    'Tue': 2,
    'Wed': 2,
    'Thu': 4,
    'Fri': 6,
    'Sat': 8,
    'Sun': 2
  }
);

// Test 2: Example with missing days (from problem)
// Dates: 2020-01-01=Wed, 04=Sat, 05=Sun, 06=Mon, 07=Tue
// Present: Wed=6, Sat=12, Sun=14, Mon=2, Tue=4
// Missing: Thu, Fri
console.log('\n========== Test 2: Missing Thu & Fri (from problem) ==========');
testCase(
  'Example 2 - Missing Thu & Fri',
  {
    '2020-01-01': 6,   // Wed
    '2020-01-04': 12,  // Sat
    '2020-01-05': 14,  // Sun
    '2020-01-06': 2,   // Mon
    '2020-01-07': 4    // Tue
  },
  {
    'Mon': 2,
    'Tue': 4,
    'Wed': 6,
    'Thu': 8,
    'Fri': 10,
    'Sat': 12,
    'Sun': 14
  }
);

// Test 3: Only Mon & Sun (minimum requirement)
console.log('\n========== Test 3: Only Mon & Sun ==========');
testCase(
  'Only Mon & Sun present - linear interpolation',
  {
    '2020-01-06': 10,  // Mon
    '2020-01-12': 20   // Sun
  },
  {
    'Mon': 10,
    'Tue': 12,
    'Wed': 13,
    'Thu': 15,
    'Fri': 17,
    'Sat': 18,
    'Sun': 20
  }
);

// Test 4: Multiple dates on same day
// 2020-01-01=Wed, 2020-01-08=Wed, 2020-01-06=Mon, 2020-01-13=Mon
console.log('\n========== Test 4: Multiple dates on same day ==========');
testCase(
  'Sum values for same day, then interpolate',
  {
    '2020-01-01': 5,   // Wed
    '2020-01-08': 10,  // Wed
    '2020-01-06': 20,  // Mon
    '2020-01-13': 15   // Mon
  },
  {
    'Mon': 35,
    'Tue': 25,
    'Wed': 15,
    'Thu': 19,
    'Fri': 23,
    'Sat': 27,
    'Sun': 31
  }
);

// Test 5: With negative values
// 2020-01-06=Mon, 2020-01-08=Wed, 2020-01-10=Fri
console.log('\n========== Test 5: Negative values ==========');
testCase(
  'With negative values',
  {
    '2020-01-06': -100, // Mon
    '2020-01-08': 50,   // Wed
    '2020-01-10': 100   // Fri
  },
  {
    'Mon': -100,
    'Tue': -25,
    'Wed': 50,
    'Thu': 75,
    'Fri': 100,
    'Sat': 33,
    'Sun': -33
  }
);

// Test 6: Missing consecutive days in middle
// 2020-01-06=Mon, 2020-01-10=Fri, 2020-01-12=Sun
console.log('\n========== Test 6: Missing consecutive days ==========');
testCase(
  'Missing Tue, Wed, Thu',
  {
    '2020-01-06': 10,  // Mon
    '2020-01-10': 30,  // Fri
    '2020-01-12': 50   // Sun
  },
  {
    'Mon': 10,
    'Tue': 15,
    'Wed': 20,
    'Thu': 25,
    'Fri': 30,
    'Sat': 40,
    'Sun': 50
  }
);

// Test 7: Edge case - only two consecutive days
console.log('\n========== Test 7: Two consecutive days ==========');
testCase(
  'Mon and Tue only',
  {
    '2020-01-06': 100,  // Mon
    '2020-01-07': 200   // Tue
  },
  {
    'Mon': 100,
    'Tue': 200,
    'Wed': 183,
    'Thu': 167,
    'Fri': 150,
    'Sat': 133,
    'Sun': 117
  }
);

// Test 8: Large numbers
console.log('\n========== Test 8: Large numbers ==========');
testCase(
  'Large positive and negative numbers',
  {
    '2020-01-06': 1000000,   // Mon
    '2020-01-08': -500000,   // Wed
    '2020-01-10': 750000     // Fri
  },
  {
    'Mon': 1000000,
    'Tue': 250000,
    'Wed': -500000,
    'Thu': 125000,
    'Fri': 750000,
    'Sat': 833333,
    'Sun': 916667
  }
);

console.log('\n========== All tests completed ==========\n');
