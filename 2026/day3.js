// day 3
const MAP = `redacted`;


let isTree = function (item) {
    return item == '#';        
}

let builTreesMap = function (input) {
    let TREES_MATRIX = {},
        TREES_LIST = [];
    input.split('\n').forEach(function (input_line, y) {
        let line_items = input_line.split('');
        line_items.forEach(function (item, x) {
            
            let is_tree = isTree(item);

            if (is_tree) {
                TREES_LIST.push({
                    x: x,
                    y: y
                });
            }

            if (typeof TREES_MATRIX[x] === 'undefined') {
                TREES_MATRIX[x] = {};
            }

            TREES_MATRIX[x][y] = is_tree ? true : false;
        });
    });

    return {
        MATRIX: TREES_MATRIX,
        LIST: TREES_LIST
    };
}

let getDistanceBetweenTrees = function (tree_1, tree_2) {
    return Math.sqrt(Math.pow((tree_2.x - tree_1.x), 2) + Math.pow((tree_2.y - tree_1.y), 2));
}

//For points A, B, C, the angle at B (the middle point)
//u = (A.x − B.x, A.y − B.y)
//v = (C.x − B.x, C.y − B.y)
// In this scenario, A is tree 2, B is tree 1 and C is a placeholder tree in the same horizontal line as tree 1
// If I know the angle, I can deduce the other trees potential positions
let getTreeLineAngle = function (tree_1, tree_2) {

    let placeholder_tree = {
        x: tree_1.x + 1,
        y: tree_1.y
    };
    
    return getAngleBetweenTrees(tree_2, tree_1, placeholder_tree);
}

let getAngleBetweenTrees = function (tree_1, tree_2, tree_3) {

    let u = {
        x: tree_1.x - tree_2.x, 
        y: tree_1.y - tree_2.y
    };

    let v = {
        x: tree_3.x - tree_2.x,
        y: tree_3.y - tree_2.y
    };

    let cos_theta = (u.x * v.x + u.y * v.y) / (Math.hypot(u.x, u.y) * Math.hypot(v.x, v.y));
    
    let theta = Math.acos(cos_theta); // radians

    let angle = theta * (180 / Math.PI);
    return angle;
}

let rotateVector = function (vector, angle) {
    angle = -angle * (Math.PI/180);
    var cos = Math.cos(angle);
    var sin = Math.sin(angle);
    return {
        x: Math.round(10000*(vector.x * cos - vector.y * sin))/10000, 
        y : Math.round(10000*(vector.x * sin + vector.y * cos))/10000
    };
}

// tree_1 = Top Left
// tree_2 = Top Right
// tree_3 = Bottom Right
// tree_4 = Bottom Left
let getThirdTree = function (tree_1, tree_2, TREES_MATRIX) {
    
    let vector = {
        x: tree_2.x - tree_1.x, 
        y: tree_2.y - tree_1.y
    };
    
    let rotated_vector = rotateVector(vector, 90);
    
    let tree_3 = {
        x: tree_1.x + rotated_vector.x,
        y: tree_1.y + rotated_vector.y
    };

    if (TREES_MATRIX[tree_3.x] && TREES_MATRIX[tree_3.x][tree_3.y]) {
        return tree_3;
    } else {
        return null;
    }
}
let getFourthTree = function (tree_1, tree_2, TREES_MATRIX) {
    
    let vector = {
        x: tree_1.x - tree_2.x, 
        y: tree_1.y - tree_2.y
    };
    
    let rotated_vector = rotateVector(vector, 270);
    
    let tree_4 = {
        x: tree_2.x + rotated_vector.x,
        y: tree_2.y + rotated_vector.y
    };

    if (TREES_MATRIX[tree_4.x] && TREES_MATRIX[tree_4.x][tree_4.y]) {
        return tree_4;
    } else {
        return null;
    }
}

let countSquares = function (input) {
    
    let MAP = builTreesMap(input);
    
    let SQUARES_TOTAL = 0;

    MAP.LIST.forEach(function (tree_1, base_index) {
        MAP.LIST.forEach(function (tree_2, inner_index) {
            if (inner_index > base_index) {
                let tree_3 = getThirdTree(tree_1, tree_2, MAP.MATRIX);
                if (tree_3) {
                    let tree_4 = getFourthTree(tree_1, tree_2, MAP.MATRIX);
                    if (tree_4) {
                        // so we don't count again squares already found, but with a different starting point
                        let is_straight_square = (tree_1.y == tree_2.y);
                        if (is_straight_square){
                            if (tree_1.x < tree_2.x) {
                                SQUARES_TOTAL++;
                            }
                        } else {
                            if (tree_1.y < tree_2.y && tree_1.x < tree_2.x) {
                                SQUARES_TOTAL++;
                            }
                        }
                    }
                }
            }
        });
    });
    return SQUARES_TOTAL;
}

console.log('final result', countSquares(MAP));
