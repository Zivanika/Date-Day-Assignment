function solution(D) {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const result = {
    'Mon': null,
    'Tue': null,
    'Wed': null,
    'Thu': null,
    'Fri': null,
    'Sat': null,
    'Sun': null
  };
  
  for (const [dateStr, value] of Object.entries(D)) {
    const date = new Date(dateStr);
    const dayIndex = date.getDay();
    const dayName = daysOfWeek[dayIndex];
    
    if (result[dayName] === null) {
      result[dayName] = value;
    } else {
      result[dayName] += value;
    }
  }
  
  const orderedDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  let i = 0;
  while (i < orderedDays.length) {
    if (result[orderedDays[i]] === null) {
      const gapStart = i - 1;
      let gapEnd = i;
      
      while (gapEnd < orderedDays.length && result[orderedDays[gapEnd]] === null) {
        gapEnd++;
      }
      
      let startValue;
      if (gapStart < 0) {
        startValue = result['Sun'];
      } else {
        startValue = result[orderedDays[gapStart]];
      }
      
      let endValue;
      if (gapEnd >= orderedDays.length) {
        endValue = result['Mon'];
      } else {
        endValue = result[orderedDays[gapEnd]];
      }
      
      const numGaps = gapEnd - gapStart - 1;
      const step = (endValue - startValue) / (numGaps + 1);
      
      for (let j = 0; j < numGaps; j++) {
        const interpolatedValue = startValue + step * (j + 1);
        result[orderedDays[gapStart + 1 + j]] = Math.round(interpolatedValue);
      }
      
      i = gapEnd;
    } else {
      i++;
    }
  }
  
  return result;
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = solution;
}
