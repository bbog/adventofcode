const INPUT = `redacted`;


// day one
let ID_COUNTS = {};

let entries = INPUT.split('\n');
entries.forEach(entry => {
    if (entry) {
        if (typeof ID_COUNTS[entry] === 'undefined') {
            ID_COUNTS[entry] = 0;
        }
        ID_COUNTS[entry]++;
    }
});

let COUNTS_FOR_IDS = {},
    COUNTS = [];
for (let id in ID_COUNTS) {
    let count = ID_COUNTS[id];
    if (typeof COUNTS_FOR_IDS[count] === 'undefined') {
        COUNTS_FOR_IDS[count] = [];
    }
    COUNTS_FOR_IDS[count].push(id);
    COUNTS.push(count);
}

let sorted_counts_most_common = [...COUNTS].sort(),
    sorted_counts_less_common = [...COUNTS].sort().reverse();

let most_common_ids = [],
    less_common_ids = [];

let most_common_extracted = 0;
while (most_common_extracted < 3 && sorted_counts_most_common.length) {
    let count = sorted_counts_most_common.splice(-1, 1);
    
    let ids = [...COUNTS_FOR_IDS[count]];

    while (ids.length && most_common_extracted < 3) {
        most_common_ids.push(ids.splice(0, 1));
        most_common_extracted++;
    }
}

let less_common_extracted = 0;
while (less_common_extracted < 3 && sorted_counts_less_common.length) {
    let count = sorted_counts_less_common.splice(-1, 1);
    
    let ids = [...COUNTS_FOR_IDS[count]];

    while (ids.length && less_common_extracted < 3) {
        less_common_ids.push(ids.splice(0, 1));
        less_common_extracted++;
    }
}

if (most_common_ids.length === 3) {
    let total = most_common_ids[0] * most_common_ids[1] * most_common_ids[2];
    console.log('most common', total);
}

if (less_common_ids.length === 3) {
    let total = less_common_ids[0] * less_common_ids[1] * less_common_ids[2];
    console.log('less common', total);
}
