// day 4

let input_1 = `redacted`,
    input_2 = `redacted`,
    input_3 = `redacted`,
    input_4 = `redacted`,
    input_5 = `redacted`,
    input_6 = `redacted`,
    input_7 = `redacted`;

let letters = 'roygbv'.split('');

let analyzeSteps = function (steps) {

  let letters = [];

  let total_unknown = 0,
      total_letters = 0;

  steps.forEach(function (step) {
    if (step === '?') {
      total_unknown++;
    }
    switch (step) {
      case '?':
        total_unknown++;
        break;

      case 'r':
        if (letters.indexOf('r') === -1) {
          letters.push('r');
          total_letters++;
        }
        break;

      case 'o':
        if (letters.indexOf('o') === -1) {
          letters.push('o');
          total_letters++;
        }
        break;

      case 'y':
        if (letters.indexOf('y') === -1) {
          letters.push('y');
          total_letters++;
        }
        break;

      case 'g':
        if (letters.indexOf('g') === -1) {
          letters.push('g');
          total_letters++;
        }
        break;

      case 'b':
        if (letters.indexOf('b') === -1) {
          letters.push('b');
          total_letters++;
        }
        break;

      case 'v':
        if (letters.indexOf('v') === -1) {
          letters.push('v');
          total_letters++;
        }
        break;
    }
  });

  let scenario = 'mixed';

  if (total_letters === 0) {
    scenario = 'all_unknown';
  } else if (total_letters === 1) {
    scenario = 'one_letter';
  } else if (total_unknown === 0) {
    scenario = 'all_letters';
  }

  return {
    scenario: scenario,
    letters: letters
  }
};

let getReducedInstructions = function (input) {
  let steps = input.split('');
  
  let steps_data = analyzeSteps(steps);
  switch(steps_data.scenario) {
    case 'all_unknown':
      return 'r';

    case 'one_letter':
      return steps_data.letters[0];

    case 'all_letters':
    case 'mixed':
    //fall-through
    default:
      //return getReducedInstructions_mixed(input, steps_data);
      return getReducedInstructions_other(input);
  }
}

let log = function () {
  let debugging = false;
  if (debugging) {
    console.log.apply(console, arguments);
  }
}

let getReducedInstructions_other = function (input) {
  // we start from two, since 1 would have been
  // the "one_letter" scenario
  let instruction_length = 2,
    max_length = input.length;

  let instruction = input;
  log('starting with input instruction', instruction);
  while (instruction_length <= max_length) {
    instruction = input.substr(0, instruction_length);
    log('looping for ', instruction, 'length', instruction_length);
    let entire_text_matches = true;

    let text_to_check = input;
    while (text_to_check.length && entire_text_matches) {

      log('checking instruction', instruction, 'against text to check', text_to_check);

      let instruction_matches = true;
      for (let index = 0; index < instruction_length; index++) {
        log('checking for index', index);
        log('instruction', instruction)
        log('text_to_check', text_to_check)
        if (instruction.charAt(index) != text_to_check.charAt(index) && text_to_check.charAt(index)) {
          if (instruction.charAt(index) == '?') {
            instruction = instruction.replaceAt(index, text_to_check.charAt(index));
            log('instruction changed to', instruction);
          } else if (text_to_check.charAt(index) != '?') {
            log('instruction', instruction, 'does not match because for index', instruction.charAt(index), 'is not', text_to_check.charAt(index));
            instruction_matches = false;
            entire_text_matches = false;
            // exiting loop
            index = instruction_length;
          }
        }
      }

      if (instruction_matches) {
        text_to_check = text_to_check.substr(instruction_length);
        
        log('instruction', instruction, 'matched, text to check is now', text_to_check);
      } else {
        log('instruction', instruction, 'found not to match');
        instruction_length++;
        entire_text_matches = false;
      }
    }

    if (entire_text_matches) {
      return instruction;
    }
  }

  return instruction;
}

// Source - https://stackoverflow.com/a/1431113
// Posted by Cem Kalyoncu, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-06, License - CC BY-SA 4.0
String.prototype.replaceAt = function(index, replacement) {
    return this.substring(0, index) + replacement + this.substring(index + replacement.length);
}

let countTotal = function (input) {
  let total = 0;

  input.split('\n').forEach(function (line) {
    let instructions = getReducedInstructions(line);
    total += instructions.length;
  });

  return total;
}

let test_input = `redacted`;

//console.log('total', countTotal(test_input));
let test_input_part_2 = test_input.replaceAll('\n', '');
console.log('total', countTotal(test_input_part_2));
