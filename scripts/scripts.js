'use strict';

let modelName = 'XYZ';
let duration = 0;

function recalculate() {
    let costLabel = document.getElementById('calculated-cost');
    if (!costLabel) return;

    let rate = 0;
    if (modelName === 'XYZ') {
        rate = 100;
    } else if (modelName === 'CPRG') {
        rate = 213;
    }

    let totalCost = duration * rate;
    costLabel.innerHTML = totalCost.toFixed(2);
}

let modelButton = document.getElementById('model-button');

function changeModel() {
    let modelText = document.getElementById('model-text');
    if (!modelText) return;

    if (modelName === 'XYZ') {
        modelName = 'CPRG';
        modelText.innerHTML = 'Model CPRG';
    } else {
        modelName = 'XYZ';
        modelText.innerHTML = 'Model XYZ';
    }

    recalculate();
}

if (modelButton) {
    modelButton.addEventListener('click', changeModel);
}

let durationButton = document.getElementById('duration-button');

function changeDuration() {
    let durationText = document.getElementById('duration-text');
    if (!durationText) return;

    let newDuration = prompt('Enter new duration:');
    if (newDuration !== null && !isNaN(newDuration)) {
        duration = parseInt(newDuration);
        durationText.innerHTML = duration;
        recalculate();
    }
}

if (durationButton) {
    durationButton.addEventListener('click', changeDuration);
}

recalculate();

