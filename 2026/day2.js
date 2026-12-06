// day 2
let calculateDistanceForProgram = function (program) {

    const ORDER = {
        'r': 0,
        'o': 1,
        'y': 2,
        'g': 3,
        'b': 4,
        'v': 5
    };

    let TOTAL_DISTANCE = 0;

    let previous_step = 'r';

    let STEPS = program.split('');
    STEPS.forEach(function (step) {

        let step_order = ORDER[step],
            previous_step_order = ORDER[previous_step],
            step_distance = 0;

        if (step_order <= previous_step_order) {
            step_distance = 6 - (previous_step_order - step_order);
        } else {
            step_distance = step_order - previous_step_order;
        }
        TOTAL_DISTANCE += step_distance;

        previous_step = step;
    });

    return TOTAL_DISTANCE;
}

//console.assert(calculateDistanceForProgram('obbvb') == 16);
//console.assert(calculateDistanceForProgram('roygbv') == 11);
//console.assert(calculateDistanceForProgram('vbgyor') == 30);
//console.assert(calculateDistanceForProgram('vvvvvv') == 35);


let sortProgram = function (program) {
    
    let sorted = program.split('').sort(function (first_step, second_step) {
        let first_distance = calculateDistanceForProgram([first_step, second_step].join('')),
            second_distance = calculateDistanceForProgram([second_step, first_step].join(''));
        if (first_distance < second_distance) {
            return 1;
        } else if (first_distance > second_distance) {
            return -1;
        } else {
            return 0;
        }
    });
    return sorted.join('');
};

//console.assert(sortProgram('vrvbvg') === 'rvvvbg');

let PROGRAM = `yyyyrooroogoyorgvgggvryrrrgoggrrgrrgvrgryrgyryvgyoyyvvooggoryyvvgggvyyyyyrgvroyorrrggrrryrggrygrrorgrggrgrvgrvyvogyrrvvoyrorgyrryrooroogyvrvogvrvryvyvroroorggoyoyoygrvyvrvgyggoggrgyoggyooyryvvygyovorrryvyygyvggrggrrgyggvvrrrgrgyyrogyvovgrrrrggrggoyyrgryrrgrrryyygvrgvvovovyyovrgyoyrrvrgrvrrrrrrorgyrvvrggryrryvgvrgyrvgrvoyovyvgrorrygrrvrovgyrvorovvggyrgovyryvryyyyrrgovrygovvgorvgoryrrygooygvgyrgyvgryyovrryyrvooogrrgygogyrvyvrrgrvrgvrrgrgryyyyroyrvvvorggovyyyrorrvgygggrvryyyoyrggrrrvrgvroyggrrgvororyryooroygyroovyyrvyvyyrrgvvggoyrooyogoyyoyrryrorrrgrgvgvgyogvgorvrvyrgooyyoyyrgyyygrvryrrvgvrrggyvrrvrvgoyyyvgoyvoyryyovrryyyovvvygoggvoygyoovoyoyyovrgrrvrgggrygggvyvvygvgrgvgroygyoyyrrorrroroyoygvvgrrgoyyryvvgyvrovgrogyvryrovovvyorgygvyrvvgryygyygoygryroryyrgovyvvvgroggrygyryyyyygygyyvyorgryyrvggrorgyvoggyrgrrrggyovgvvgyyyyogyroygygvryyrygyrovrryooovygvgryrgrroyyrggvggrgrgvgryroyvgoyvrgyroyygyggrryygrorygrgyorvgoogyyvgggrvrrrrrvvygvryyrryggryogyyrygygyvoyvvvvoggoggryryyrvyrygrorrryyrrrogggyyogyrgvyyryyvryryrryyvgrgvvovorrrgyrgygrvygryyrorvgoryrovyrgryrooorrygvgyggr`;
calculateDistanceForProgram(PROGRAM);

calculateDistanceForProgram(sortProgram(PROGRAM));
