// day 6

const INPUT = `redacted`;

const TEST_INPUT = `redacted`;

function parseInputAndGetStructure (input) {

    const structure = {};

    const input_lines = input.split('\n');
    input_lines.forEach((line) => {
        const line_parts = line.split('-'),
            connector = line_parts[0],
            connects_to = line_parts[1];

        if (typeof structure[connector] === 'undefined') {
            structure[connector] = [];
        }

        const connectors = connects_to.split(',');
        connectors.forEach((connecting_to) => {
            
            if (structure[connector].indexOf(connecting_to) === -1) {
                structure[connector].push(connecting_to);
            }

            if (typeof structure[connecting_to] === 'undefined') {
                structure[connecting_to] = [];
            }

            if (structure[connecting_to].indexOf(connector) === -1) {
                structure[connecting_to].push(connector);
            }
        });
    });
    
    return structure;
}

function buildLightsGrid(structure) {

    let total_connectors = 0;

    let corners= [],
        edges = [];

    for (let connector in structure) {

        total_connectors++;
        
        let connections = structure[connector],
            total_connections = connections.length;

        if (total_connections === 2) {
            corners.push(connector);
        } else if (total_connections === 3) {
            edges.push(connector);
        }
    }


    const grid_size = Math.sqrt(total_connectors);

    //console.log('corners', corners);
    //console.log('edges', edges);

    const lights_grid = [];
    for (let index = 0; index < grid_size; index++) {
        lights_grid[index] = [];
    }

    let used_connections = {};

    let getLightForCoordinates = function (row_index, column_index) {
        if (row_index == 0) {
            if (column_index == 0) {
                let first_corner = corners[0];
                return first_corner;
            } else {
                let left_neighbour = lights_grid[row_index][column_index - 1],
                    connections = structure[left_neighbour],
                    connection_index = 0,
                    total_connections = connections.length;
                if (column_index == grid_size - 1) {
                    for ( ; connection_index < total_connections; connection_index++) {
                        let connection = connections[connection_index];
                        if (corners.indexOf(connection) !== -1) {
                            return connection;
                        }
                    }
                } else {
                    for ( ; connection_index < total_connections; connection_index++) {
                        let connection = connections[connection_index];
                        if (edges.indexOf(connection) !== -1 && !used_connections[connection]) {
                            return connection;
                        }
                    }
                }
            }
        } else {
            if (column_index == 0) {
                let top_neighbour  = lights_grid[row_index - 1][column_index],
                    top_connections  = structure[top_neighbour],
                    connection_index = 0,
                    total_connections = top_connections.length;
                for ( ; connection_index < total_connections; connection_index++) {
                    let connection = top_connections[connection_index];
                    if (!used_connections[connection]) {
                        return connection;
                    }
                }
            } else {
                let left_neighbour = lights_grid[row_index][column_index - 1],
                    top_neighbour  = lights_grid[row_index - 1][column_index],
                    left_connections = structure[left_neighbour],
                    top_connections  = structure[top_neighbour];
                let intersection = left_connections.filter(function (x) {
                    return top_connections.includes(x) && !used_connections[x];
                });
                return intersection[0];
            }
        }
    }

    for (let row_index = 0; row_index < grid_size; row_index++) {
        for (let column_index = 0; column_index < grid_size; column_index++) {
            let light = getLightForCoordinates(row_index, column_index);
            lights_grid[row_index][column_index] = light;
            used_connections[light] = true;
        }
    }

    return lights_grid;
}

function rotateGridClockwise (lights_grid) {
    // Source - https://stackoverflow.com/a/58668351
    // Posted by Nitin Jadhav, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-12-22, License - CC BY-SA 4.0

    return lights_grid[0].map((val, index) => lights_grid.map(row => row[index]).reverse());
}

function flipGridX (lights_grid) {

    let grid_size = lights_grid[0].length;

    let flipped_grid = [];
    for (let index = 0; index < grid_size; index++) {
        flipped_grid[index] = [];
    }

    for (let row_index = 0; row_index < grid_size; row_index++) {
        for (let column_index = 0; column_index < grid_size; column_index++) {
            flipped_grid[row_index][grid_size - 1 - column_index] = lights_grid[row_index][column_index];
        }
    }

    return flipped_grid;
}

function flipGridY (lights_grid) {

    let grid_size = lights_grid[0].length;

    let flipped_grid = [];
    for (let index = 0; index < grid_size; index++) {
        flipped_grid[index] = [];
    }

    for (let row_index = 0; row_index < grid_size; row_index++) {
        for (let column_index = 0; column_index < grid_size; column_index++) {
            flipped_grid[grid_size - 1 - row_index][column_index] = lights_grid[row_index][column_index];
        }
    }

    return flipped_grid;
}

function getLightCoordinates (id, lights_grid) {
    let grid_size = lights_grid[0].length;
    
    for (let row_index = 0; row_index < grid_size; row_index++) {
        for (let column_index = 0; column_index < grid_size; column_index++) {
            if (lights_grid[row_index][column_index] == id) {
                return {
                    x: column_index,
                    y: row_index
                }
            }
        }
    }
}

function getStructureCenter (structure) {
    
    let center = '';

    let lights_grid = buildLightsGrid(structure),
        grid_size = lights_grid[0].length;    

    let center_index = Math.floor(grid_size / 2);

    //console.log(lights_grid);

    center = lights_grid[center_index][center_index];

    return center;
}



//const structure = parseInputAndGetStructure(TEST_INPUT);
const structure = parseInputAndGetStructure(INPUT);

//const center = getStructureCenter(structure);
//console.log(center);

function coordinatesMatchConditions (c1, c2, c3) {

    //The light with ID 1 goes at coordinates redacted,redacted.
    //The light with ID 2 goes at coordinates redacted,redacted.
    //The light with ID 3 goes at coordinates redacted,redacted.

    // redacted < redacted < redacted
    if (c2.x < c1.x && c1.x < c3.x) {
        // redacted < redacted < redacted
        if (c1.y < c3.y && c3.y < c2.y) {
            return true;
        }
    }

    return false;
}

function solvePart2_getCorrectRotation (lights_grid) {
    
    let light_1_coordinates = getLightCoordinates(1, lights_grid),
        light_2_coordinates = getLightCoordinates(2, lights_grid),
        light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes');
        return lights_grid;
    }
    
    // rotation 1
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after rotation 1');
        return lights_grid;
    }

    // rotation 2
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after rotation 2');
        return lights_grid;
    }

    // rotation 3
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after rotation 3');
        return lights_grid;
    }
    
    // flip X
    lights_grid = flipGridX(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip X');
        return lights_grid;
    }

    // flip X rotate 1
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip X rotation 1');
        return lights_grid;
    }

    // flip X rotate 2
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip X rotation 2');
        return lights_grid;
    }

    // flip X rotate 3
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip X rotation 3');
        return lights_grid;
    }

    // flip Y
    lights_grid = flipGridY(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip Y')
    }

    // flip Y rotate 1
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip Y rotation 1');
        return lights_grid;
    }

    // flip Y rotate 2
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip Y rotation 2');
        return lights_grid;
    }

    // flip Y rotate 3
    lights_grid = rotateGridClockwise(lights_grid);
    light_1_coordinates = getLightCoordinates(1, lights_grid);
    light_2_coordinates = getLightCoordinates(2, lights_grid);
    light_3_coordinates = getLightCoordinates(3, lights_grid);

    if (coordinatesMatchConditions(light_1_coordinates, light_2_coordinates, light_3_coordinates)) {
        console.log('yes after flip Y rotation 3');
        return lights_grid;
    }
}

function solvePart2 (structure) {

    let lights_grid = buildLightsGrid(structure);
    
    lights_grid = solvePart2_getCorrectRotation(lights_grid);

    let light_1_coordinates = getLightCoordinates(1, lights_grid);

    let light_2026_coordinates =  getLightCoordinates(2026, lights_grid);
    //The light with ID 1 goes at coordinates redacted,redacted.

    //console.log(light_1_coordinates)
    //console.log(light_2026_coordinates)

    let diff_x = redacted - light_1_coordinates.x,
        diff_y = redacted - light_1_coordinates.y;

    let x = light_2026_coordinates.x + diff_x,
        y = light_2026_coordinates.y + diff_y;

    console.log(x + ',' + y);

}
solvePart2(structure);
