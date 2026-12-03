// day 2
let calculateDistanceForProgram = function (program) {
    let ORDER = {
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

let PROGRAM = `yyyyrooroogoyorgvgggvryrrrgoggrrgrrgvrgryrgyryvgyoyyvvooggoryyvvgggvyyyyyrgvroyorrrggrrryrggrygrrorgrggrgrvgrvyvogyrrvvoyrorgyrryrooroogyvrvogvrvryvyvroroorggoyoyoygrvyvrvgyggoggrgyoggyooyryvvygyovorrryvyygyvggrggrrgyggvvrrrgrgyyrogyvovgrrrrggrggoyyrgryrrgrrryyygvrgvvovovyyovrgyoyrrvrgrvrrrrrrorgyrvvrggryrryvgvrgyrvgrvoyovyvgrorrygrrvrovgyrvorovvggyrgovyryvryyyyrrgovrygovvgorvgoryrrygooygvgyrgyvgryyovrryyrvooogrrgygogyrvyvrrgrvrgvrrgrgryyyyroyrvvvorggovyyyrorrvgygggrvryyyoyrggrrrvrgvroyggrrgvororyryooroygyroovyyrvyvyyrrgvvggoyrooyogoyyoyrryrorrrgrgvgvgyogvgorvrvyrgooyyoyyrgyyygrvryrrvgvrrggyvrrvrvgoyyyvgoyvoyryyovrryyyovvvygoggvoygyoovoyoyyovrgrrvrgggrygggvyvvygvgrgvgroygyoyyrrorrroroyoygvvgrrgoyyryvvgyvrovgrogyvryrovovvyorgygvyrvvgryygyygoygryroryyrgovyvvvgroggrygyryyyyygygyyvyorgryyrvggrorgyvoggyrgrrrggyovgvvgyyyyogyroygygvryyrygyrovrryooovygvgryrgrroyyrggvggrgrgvgryroyvgoyvrgyroyygyggrryygrorygrgyorvgoogyyvgggrvrrrrrvvygvryyrryggryogyyrygygyvoyvvvvoggoggryryyrvyrygrorrryyrrrogggyyogyrgvyyryyvryryrryyvgrgvvovorrrgyrgygrvygryyrorvgoryrovyrgryrooorrygvgyggr`;
calculateDistanceForProgram(PROGRAM);
