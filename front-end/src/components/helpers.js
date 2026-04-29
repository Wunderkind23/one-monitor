// function to format numbers
export function formatNumber(value) {
    const options = {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: value.toString().length > 3? 1 : 0,
    minimumFractionDigits: value.toString().length > 3? 1 : 0
    };
  
    return value.toLocaleString('en-US', options)
  }
  
//conditional colouring
export function condProgressColor(value) {
    let value_float = parseFloat(value.split('%')[0]/100);
    if (isNaN(value_float)) {
      return ""
    } else {
      if (value_float >=0.99) {
        return "#006400"
      } else if (value_float >=0.9 & value_float < 0.99 ) {
        return "#90EE90" 
      } else if (value_float >=0.6 & value_float < 0.9) {
        return "#FFA500" // thus is not the same with else look closely
      } 
      else {
        return "#FF4500"
      }
    }
    
    
  }
  
// function to sort any object with status and count arrays 
export function sortObject(unsorted) {
    const data = unsorted.data;
    const keyNames = Object.keys(data);
    const descriptionCol = keyNames[0] === 'count'? keyNames[1]: keyNames[0];
    const combined = data[descriptionCol].map((status, index) => ({
        name: status,
        value: data.count[index]
    }));
  
    // Sort by value in descending order
    combined.sort((a, b) => b.value - a.value);
  
    // Separate sorted values and statuses
    const sortedCounts = combined.map(item => item.value);
    const sortedStatuses = combined.map(item => item.name);
  
    return {
        data: {
          [keyNames[0]]: sortedCounts,
          [keyNames[1]]: sortedStatuses
        }
    };
  }
  
// function to convert undelivered object data to rechart format
export function transformObject(payload, dataType) {
    let payload_sorted = {};
    let transformed = [];
    // for now only sort count and status objects. Trend should be sorted from the API
    if (['bar-data', 'table-data'].includes(dataType)){
      payload_sorted = sortObject(payload);
    } else {
      payload_sorted = payload;
    }
    const data = payload_sorted.data;
  
    if (dataType === 'bar-data'){
      const keyNames = Object.keys(data);
      const descriptionCol = keyNames[0] === 'count'? keyNames[1]: keyNames[0]
      transformed = data[descriptionCol].map((status, index) => ({
        status: status.length > 40? status.slice(0, 40) + "...": status,
        count: data.count[index],
        fill: index === 0? "#C0504D": "#E6E9F2", // use dark red for highest failure category otherwise light ocean blue
        color: "black"
      }));
    } else {
      const keyNames = Object.keys(data);
      for (let i=0; i < data[keyNames[0]].length; i++){
        let eachObj = {}
        for (let j=0; j < keyNames.length; j++){
          eachObj[keyNames[j]]=data[keyNames[j]][i];
        }
  
        transformed.push(eachObj);
  
      }
      
    }
    return transformed
  }
  
