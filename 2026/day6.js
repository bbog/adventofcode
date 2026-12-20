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

function getStructureCenter (structure) {
    
    let center = '';

    let max_connections = 0;

    let total_connectors = 0;

    let corners= [],
        edges = [];


    for (let connector in structure) {

        total_connectors++;
        
        let connections = structure[connector],
            total_connections = connections.length;

        if (total_connections > max_connections) {
            center = connector;
            max_connections = total_connections;
        }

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

    let center_index = Math.floor(grid_size / 2);

    //console.log(lights_grid);

    center = lights_grid[center_index][center_index];

    return center;
}

//const structure = parseInputAndGetStructure(TEST_INPUT);
const structure = parseInputAndGetStructure(INPUT);

const center = getStructureCenter(structure);

console.log(center);
