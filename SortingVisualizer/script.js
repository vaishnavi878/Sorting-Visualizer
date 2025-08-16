let array = [];
const arraySize = 30;
let speed = 200;

// Generate random array
function generateArray() {
    array = [];
    for (let i = 0; i < arraySize; i++) {
        array.push(Math.floor(Math.random() * 300) + 20);
    }
    displayArray();
}

// Display array bars
function displayArray(highlightIndices = [], sortedIndices = []) {
    const container = document.getElementById('array-container');
    container.innerHTML = '';
    array.forEach((value, index) => {
        const bar = document.createElement('div');
        bar.classList.add('array-bar');
        bar.style.height = `${value}px`;

        if (highlightIndices.includes(index)) {
            bar.style.backgroundColor = 'red'; // active comparison
        } else if (sortedIndices.includes(index)) {
            bar.style.backgroundColor = 'blue'; // sorted
        } else {
            bar.style.backgroundColor = '#4CAF50'; // default
        }
        container.appendChild(bar);
    });
}

// Update speed from slider
document.getElementById('speedControl').addEventListener('input', (e) => {
    speed = parseInt(e.target.value);
});

// Delay helper
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Play sound
function playSound(value) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(value * 2, audioCtx.currentTime);
    oscillator.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.05);
}

// ---------------- Bubble Sort ----------------
async function bubbleSort() {
    let sorted = [];
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            displayArray([j, j + 1], sorted);
            await sleep(speed);
            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                playSound(array[j]);
            }
        }
        sorted.push(array.length - i - 1);
    }
    displayArray([], array.map((_, i) => i));
}

// ---------------- Selection Sort ----------------
async function selectionSort() {
    let sorted = [];
    for (let i = 0; i < array.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < array.length; j++) {
            displayArray([minIdx, j], sorted);
            await sleep(speed);
            if (array[j] < array[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
            [array[i], array[minIdx]] = [array[minIdx], array[i]];
            playSound(array[i]);
        }
        sorted.push(i);
    }
    displayArray([], array.map((_, i) => i));
}

// ---------------- Insertion Sort ----------------
async function insertionSort() {
    let sorted = [];
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;
        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            displayArray([j, j + 1], sorted);
            playSound(array[j]);
            await sleep(speed);
            j--;
        }
        array[j + 1] = key;
        sorted = Array.from({length: i+1}, (_, k) => k);
    }
    displayArray([], array.map((_, i) => i));
}

// ---------------- Merge Sort ----------------
async function mergeSortWrapper() {
    await mergeSort(0, array.length - 1);
    displayArray([], array.map((_, i) => i));
}

async function mergeSort(left, right) {
    if (left >= right) return;
    let mid = Math.floor((left + right) / 2);
    await mergeSort(left, mid);
    await mergeSort(mid + 1, right);
    await merge(left, mid, right);
}

async function merge(left, mid, right) {
    let leftArr = array.slice(left, mid + 1);
    let rightArr = array.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;
    while (i < leftArr.length && j < rightArr.length) {
        displayArray([k]);
        await sleep(speed);
        if (leftArr[i] <= rightArr[j]) {
            array[k] = leftArr[i];
            playSound(array[k]);
            i++;
        } else {
            array[k] = rightArr[j];
            playSound(array[k]);
            j++;
        }
        k++;
    }

    while (i < leftArr.length) {
        array[k] = leftArr[i];
        playSound(array[k]);
        displayArray([k]);
        await sleep(speed);
        i++; k++;
    }

    while (j < rightArr.length) {
        array[k] = rightArr[j];
        playSound(array[k]);
        displayArray([k]);
        await sleep(speed);
        j++; k++;
    }
}

// ---------------- Quick Sort ----------------
async function quickSortWrapper() {
    await quickSort(0, array.length - 1);
    displayArray([], array.map((_, i) => i));
}

async function quickSort(low, high) {
    if (low < high) {
        let pi = await partition(low, high);
        await quickSort(low, pi - 1);
        await quickSort(pi + 1, high);
    }
}

async function partition(low, high) {
    let pivot = array[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        displayArray([j, high]);
        await sleep(speed);
        if (array[j] < pivot) {
            i++;
            [array[i], array[j]] = [array[j], array[i]];
            playSound(array[i]);
        }
    }
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    playSound(array[i + 1]);
    return i + 1;
}

// Generate initial array
generateArray();
