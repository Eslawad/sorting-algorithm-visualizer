let array = [];

function generateArray() {
    array = [];
    for (let i = 0; i < 10; i++) {
        array.push(Math.floor(Math.random() * 90) + 10);
    }
    renderArray();
}

function useUserArray() {
    const input = document.getElementById("arrayInput").value.trim();
    if (input === "") return;

    array = input.split(/\s+/).map(Number).filter(n => !isNaN(n));
    renderArray();
}

function renderArray(active = [], sorted = []) {
    const container = document.getElementById("array");
    container.innerHTML = "";

    array.forEach((value, index) => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value * 2 + "px";

        if (active.includes(index)) bar.classList.add("active");
        if (sorted.includes(index)) bar.classList.add("sorted");

        const label = document.createElement("span");
        label.innerText = value;

        bar.appendChild(label);
        container.appendChild(bar);
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function startSort() {
    let algo = document.getElementById("algorithm").value;
    let delay = document.getElementById("speed").value;

    if (algo === "bubble") await bubbleSort(delay);
    if (algo === "selection") await selectionSort(delay);
    if (algo === "insertion") await insertionSort(delay);
}

// Bubble Sort
async function bubbleSort(delay) {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            renderArray([j, j + 1]);
            await sleep(delay);

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
            }
        }
    }
    renderArray([], [...Array(array.length).keys()]);
}

// Selection Sort
async function selectionSort(delay) {
    for (let i = 0; i < array.length; i++) {
        let min = i;
        for (let j = i + 1; j < array.length; j++) {
            renderArray([min, j]);
            await sleep(delay);
            if (array[j] < array[min]) min = j;
        }
        [array[i], array[min]] = [array[min], array[i]];
    }
    renderArray([], [...Array(array.length).keys()]);
}

// Insertion Sort
async function insertionSort(delay) {
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            j--;
            renderArray([j + 1]);
            await sleep(delay);
        }
        array[j + 1] = key;
    }
    renderArray([], [...Array(array.length).keys()]);
}

// Initial
generateArray();
