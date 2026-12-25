const INPUT = `redacted`;

function parseLine (line) {

    let type = '',
        coordinate = '',
        at,
        from,
        between;

    if (line.indexOf(' at ') !== -1) {
        //X is at 123,456 means that location X is at coordinates 123,456.
        type = 'at';

        let at_reg_exp = new RegExp('^([A-Z]{1,}) is at ([0-9]{1,}),([0-9]{1,})$'),
            matches = at_reg_exp.exec(line);
        
        coordinate = matches[1];
        
        at = {
            x: parseInt(matches[2], 10),
            y: parseInt(matches[3], 10)
        };

    } else if (line.indexOf(' from ') !== -1) {
        //Y is -2,+8 from X means that location Y's coordinates can be found by starting at location X and then going -2,+8 from there. (So, if X were at 123,456, then Y would be at 121,464.)
        type = 'from';

        let from_reg_exp = new RegExp('^([A-Z]+) is ([-+][0-9]+),([-+][0-9]+) from ([A-Z]+)$'),
            matches = from_reg_exp.exec(line);
        
        coordinate = matches[1];
        
        from = {
            coordinate: matches[4],
            x: parseInt(matches[2], 10),
            y: parseInt(matches[3], 10)
        };

    } else if (line.indexOf(' between ') !== -1) {
        //Z is between X and Y means that location Z is exactly halfway between locations X and Y. (So, if X were at 123,456 and Y were at 121,464, then Z would be at 122,460.)
        type = 'between';
        
        let between_reg_exp = new RegExp('^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$'),
            matches = between_reg_exp.exec(line);
        
        coordinate = matches[1];
        
        between = {
            first_coordinate: matches[2],
            second_coordinate: matches[3]
        };
    }

    return {
        type: type,
        coordinate: coordinate,
        at: at,
        from: from,
        between: between
    }
}

function sortInput (input) {

    let at = [],
        from = [],
        between = [];

    let lines = input.split('\n');
    lines.forEach(function (line) {
        let line_data = parseLine(line);

        switch (line_data.type) {
            case 'at':
                at.push(line_data);
                break;

            case 'from':
                from.push(line_data);
                break;

            case 'between':
                between.push(line_data);
                break;
        }
    });

    return {
        at: at,
        from: from,
        between: between
    }
}

function buildMapFromSortedInput (sorted_input, locations, from_left, between_left) {

    if (typeof locations === 'undefined') {
        locations = {};
    }

    while (sorted_input.at.length > 0) {
        const location_data = sorted_input.at.shift();
        locations[location_data.coordinate] = {
            x: location_data.at.x,
            y: location_data.at.y
        };

        if (location_data.coordinate == 'SHOVEL') {
            return locations;
        }
    }

    let total_from = sorted_input.from.length,
        from_index = 0;
    while (from_index < total_from) {

        const location_data = sorted_input.from[from_index],
            from_coordinate = location_data.from.coordinate,
            from_location = locations[from_coordinate];
        if (typeof from_location !== 'undefined') {
            
            let x = from_location.x + location_data.from.x,
                y = from_location.y + location_data.from.y;

            locations[location_data.coordinate] = {
                x: x,
                y: y
            };

            if (location_data.coordinate == 'SHOVEL') {
                return locations;
            }

            sorted_input.from.splice(from_index, 1);
            total_from--;
        } else {
            from_index++;
        }
    }

    let total_between = sorted_input.between.length,
        between_index = 0;
    while (between_index < total_between) {

        const location_data = sorted_input.between[between_index],
            first_coordinate = location_data.between.first_coordinate,
            second_coordinate = location_data.between.second_coordinate,
            first_location = locations[first_coordinate],
            second_location = locations[second_coordinate];
        if (typeof first_location !== 'undefined' && typeof second_location !== 'undefined') {
            let distance_x = second_location.x - first_location.x,
                distance_y = second_location.y - first_location.y;

            let x = first_location.x + distance_x / 2,
                y = first_location.y + distance_y / 2;

            locations[location_data.coordinate] = {
                x: x,
                y: y
            };

            if (location_data.coordinate == 'SHOVEL') {
                return locations;
            }

            sorted_input.between.splice(between_index, 1);
            total_between--;
        } else {
            between_index++;
        }
    }

    let current_from_left = sorted_input.from.length,
        current_between_left = sorted_input.between.length;
    if (current_from_left || current_between_left) {
        if ((typeof from_left !== 'undefined' && current_from_left !== from_left) ||  (typeof between_left !== 'undefined' && current_between_left !== between_left)) {
            buildMapFromSortedInput(sorted_input, locations, current_from_left, current_between_left);
        } else if (typeof from_left === 'undefined') {
            buildMapFromSortedInput(sorted_input, locations, current_from_left, current_between_left);   
        }
    }

    return locations;
}

function parseInput (input) {

    let sorted_input = sortInput(input);

    let locations = buildMapFromSortedInput(sorted_input);
    if (locations['SHOVEL']) {
        console.log('SHOVEL: ' + locations['SHOVEL'].x + ',' + locations['SHOVEL'].y);
    }
}

parseInput(INPUT);
