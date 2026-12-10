// day 5

let INPUT = `redacted`;

let getKeysFromInput = function (input) {
  let keys = input.split(' ');
  keys = keys.map(function (key) {
    key = key.replace(/[\[\]]/g, '');
    return key;
  });
  return keys;
}

let interpretKey = function (key) {
  
  let type  = '',
      value = key,
      from  = '',
      to    = '';

  if (key === 'bksp') {
    type = 'backspace';
  } else if (key === 'oct') {
    type = 'octal';
  } else if (key.indexOf('*') === 0) {
    type = 'multiply';
    value = key.replaceAll('*', '');
    value = parseInt(10, value);
  } else if (key.indexOf('/') === 0) {
    type = 'divide';
    value = key.replaceAll('/', '');
    value = parseInt(10, value);
  } else if (key.indexOf('->') !== -1) {
    type = 'replace';
    let parts = key.split('->');
    from = parts[0];
    to   = parts[1];
  } else {
    type = 'digit';
    value = parseInt(key);
  }

  return {
    type: type,
    value: value,
    from: from,
    to: to
  }
};

let pressKey = function (number, key) {
  let key_data = interpretKey(key);
  //console.log('key', key_data.type, key_data.value, key_data.from, key_data.to);
  switch (key_data.type) {
    case 'digit':
      if (number == 0) {
        number = key_data.value;
      } else {
        number = number + '' + key_data.value;
        number = parseInt(number, 10);
      }
      break;

    case 'multiply':
      number = number * key_data.value;
      break;

    case 'divide':
      number = Math.floor(number / key_data.value);
      break;

    case 'replace':
      number = String(number).replaceAll(key_data.from, key_data.to);
      number = parseInt(number, 10);
      break;

    case 'octal':
      number = parseInt(number.toString(8), 10);
      break;

    case 'backspace':
      number = String(number);
      if (number.length <= 1) {
        number = 0;
      } else {
        number = number.substr(0, number.length - 1);
        number = parseInt(number, 10);
      }
      break;
  }

  return number;
};

let pressKeys = function (keys) {
  let number = 0;
  keys.forEach(function (key) {
    //console.log('number', number, 'key', key); 
    number = pressKey(number, key);
    //console.log('number', number);
  });
  return number;
};

let getKeysCombinations = function (keys) {
  let combinations = new Set();
  keys.forEach(function (key1) {
    
    combinations.add(key1);
    
    keys.forEach(function (key2) {

      combinations.add(key2);
      
      combinations.add(key1 + '.' + key1);
      combinations.add(key1 + '.' + key2);
      combinations.add(key2 + '.' + key1);
      combinations.add(key2 + '.' + key2);
      
      keys.forEach(function (key3) {

        combinations.add(key3);

        combinations.add(key1 + '.' + key3);
        combinations.add(key3 + '.' + key1);
        combinations.add(key2 + '.' + key3);
        combinations.add(key3 + '.' + key2);
        combinations.add(key3 + '.' + key3);

        combinations.add(key1 + '.' + key1 + '.' + key1);
        combinations.add(key1 + '.' + key1 + '.' + key2);
        combinations.add(key1 + '.' + key1 + '.' + key3);
        combinations.add(key1 + '.' + key2 + '.' + key1);
        combinations.add(key1 + '.' + key2 + '.' + key2);
        combinations.add(key1 + '.' + key2 + '.' + key3);
        combinations.add(key1 + '.' + key3 + '.' + key1);
        combinations.add(key1 + '.' + key3 + '.' + key2);
        combinations.add(key1 + '.' + key3 + '.' + key3);

        combinations.add(key2 + '.' + key1 + '.' + key1);
        combinations.add(key2 + '.' + key1 + '.' + key2);
        combinations.add(key2 + '.' + key1 + '.' + key3);
        combinations.add(key2 + '.' + key2 + '.' + key1);
        combinations.add(key2 + '.' + key2 + '.' + key2);
        combinations.add(key2 + '.' + key2 + '.' + key3);
        combinations.add(key2 + '.' + key3 + '.' + key1);
        combinations.add(key2 + '.' + key3 + '.' + key2);
        combinations.add(key2 + '.' + key3 + '.' + key3);

        combinations.add(key3 + '.' + key1 + '.' + key1);
        combinations.add(key3 + '.' + key1 + '.' + key2);
        combinations.add(key3 + '.' + key1 + '.' + key3);
        combinations.add(key3 + '.' + key2 + '.' + key1);
        combinations.add(key3 + '.' + key2 + '.' + key2);
        combinations.add(key3 + '.' + key2 + '.' + key3);
        combinations.add(key3 + '.' + key3 + '.' + key1);
        combinations.add(key3 + '.' + key3 + '.' + key2);
        combinations.add(key3 + '.' + key3 + '.' + key3);
      });
    });
  });

  return combinations;
}

let KEYS = getKeysFromInput(INPUT);
let KEYS_COMBINATIONS = getKeysCombinations(KEYS);

let numbers = new Set();

for (let key_values of KEYS_COMBINATIONS) {
  let set_keys = key_values.split('.');
  let number = pressKeys(set_keys);
  numbers.add(number);
}

let TOTAL = 0;
for (let number of numbers) {
  TOTAL += number;
}

console.log(TOTAL);
