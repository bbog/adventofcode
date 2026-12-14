// day 5

let INPUT = `redacted`;

/*
[A]: When pressed, appends A to the displayed value. (If the displayed value was 0, it is replaced with A instead.) So, if the screen currently shows 0, pushing [3] once would change the value to 3, and pushing it a second time would change the value to 33.
[*A]: When pressed, multiplies the displayed value by A. If the screen currently shows 0, pushing [*11] once would leave the value as 0; if the screen currently shows 123, pushing [*11] would change the value to 1353.
[/A]: When pressed, divides the displayed value by A, rounded down. If the screen currently shows 118, pushing [/7] would change the value to 16; pushing [/7] again would change the value to 2.
[A->B]: When pressed, replaces all instances of A in the displayed value with B. If the screen currently shows 101, pushing [1->8] would change the value to 808. If the screen currently shows 0, pushing [0->8] would change the value to 8.
[oct]: When pressed, replaces the displayed value with the digits of its octal representation. If the screen currently shows 123, pushing [oct] would change the value to 173; pushing [oct] a second time would change the value to 255.
[bksp]: When pressed, removes the rightmost digit of the displayed value. (If the displayed value only had one digit, the value becomes 0 instead.) If the screen currently shows 26, pushing [bksp] would change the value to 2; pushing [bksp] a second time would change the value to 0, and pushing [bksp] again would leave the value as 0.
*/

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
    value = parseInt(value, 10);
  } else if (key.indexOf('/') === 0) {
    type = 'divide';
    value = key.replaceAll('/', '');
    value = parseInt(value, 10);
  } else if (key.indexOf('->') !== -1) {
    type = 'replace';
    let parts = key.split('->');
    from = parts[0];
    to   = parts[1];
  } else {
    type = 'digit';
    value = parseInt(key, 10);
  }

  return {
    type: type,
    value: value,
    from: from,
    to: to
  }
};

let pressKey = function (number, key) {

  let new_number;

  let key_data = interpretKey(key);
  //console.log('key', key_data.type, key_data.value, key_data.from, key_data.to);
  switch (key_data.type) {
    case 'digit':
      if (number == 0) {
        new_number = key_data.value;
      } else {
        new_number = number + '' + key_data.value;
        new_number = parseInt(new_number, 10); 
      }
      break;

    case 'multiply':
      new_number = number * key_data.value;
      break;

    case 'divide':
      new_number = Math.floor(number / key_data.value);
      break;

    case 'replace':
      new_number = String(number).replaceAll(key_data.from, key_data.to);
      new_number = parseInt(new_number, 10);
      break;

    case 'octal':
      new_number = parseInt(number.toString(8), 10);
      break;

    case 'backspace':
      new_number = String(number);
      if (new_number.length <= 1) {
        new_number = 0;
      } else {
        new_number = new_number.substr(0, new_number.length - 1);
        new_number = parseInt(new_number, 10);
      }
      break;
  }

  if (new_number <= 9999) {
    number = new_number;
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
//let KEYS_COMBINATIONS = getKeysCombinations(KEYS);

let numbers = new Set();

/*
for (let key_values of KEYS_COMBINATIONS) {
  let set_keys = key_values.split('.');
  let number = pressKeys(set_keys);
  numbers.add(number);
}
*/

let keepPressingKeys = function (seed, key_index) {
  
  let key = KEYS[key_index];

  //console.log('keepPressingKeys', seed, key_index, key)
  let number = pressKey(seed, key);

  if (number == seed) {
    if (key_index + 1 < KEYS.length) {
      keepPressingKeys(number, key_index + 1)
    }
  } else {
    if (!numbers.has(number)) {
      numbers.add(number);
      loopTroughKeys(number);
    }
  }
};

let loopTroughKeys = function (seed) {
  let key_index = 0,
      total_keys = KEYS.length;
  for ( ; key_index < total_keys; key_index++) {
    keepPressingKeys(seed, key_index);
  }
}

let seed = 0;
loopTroughKeys(seed);


let TOTAL = 0;
for (let number of numbers) {
  TOTAL += number;
}
console.log(TOTAL);
