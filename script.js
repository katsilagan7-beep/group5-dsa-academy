/* =====================================
   NAVIGATION
===================================== */

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageName = document.getElementById("pageName");

function showPage(id) {
    pages.forEach(page => page.classList.remove("active"));

    const target = document.getElementById(id);
    if (!target) return;

    target.classList.add("active");

    navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === id);
    });

    const active = document.querySelector(
        `.nav-link[data-page="${id}"]`
    );

    pageName.textContent = active
        ? active.textContent.trim()
        : id;
}

navLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.go);
    });
});


/* =====================================
   DATA STRUCTURES EXAMPLES
===================================== */

const structureExamples = {

    "Array": {
        description: "An Array stores multiple values in a single variable. Each element has an index starting at 0.",
        code: `let fruits = ["Apple", "Banana", "Orange"];

console.log(fruits[0]);

fruits.push("Mango");

console.log(fruits);`,
        output: `Apple

["Apple", "Banana", "Orange", "Mango"]`
    },

    "Linked List": {
        description: "A Linked List consists of nodes. Each node stores a value and a reference to the next node.",
        code: `class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

let first = new Node(10);
let second = new Node(20);

first.next = second;

console.log(first.data);
console.log(first.next.data);`,
        output: `10
20`
    },

    "Stack": {
        description: "A Stack follows Last In, First Out (LIFO). The last element added is the first one removed.",
        code: `let stack = [];

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack);

stack.pop();

console.log(stack);`,
        output: `[10, 20, 30]

[10, 20]`
    },

    "Queue": {
        description: "A Queue follows First In, First Out (FIFO). The first element added is the first one removed.",
        code: `let queue = [];

queue.push(10);
queue.push(20);
queue.push(30);

console.log(queue);

queue.shift();

console.log(queue);`,
        output: `[10, 20, 30]

[20, 30]`
    },

    "Tree": {
        description: "A Tree is a hierarchical data structure made up of parent and child nodes.",
        code: `class Node {
    constructor(value) {
        this.value = value;
        this.children = [];
    }
}

let root = new Node("A");

root.children.push(new Node("B"));
root.children.push(new Node("C"));

console.log(root.value);
console.log(root.children[0].value);
console.log(root.children[1].value);`,
        output: `A
B
C`
    },

    "Graph": {
        description: "A Graph consists of vertices and edges that represent connections between elements.",
        code: `let graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A"],
    D: ["B"]
};

console.log(graph.A);
console.log(graph.B);`,
        output: `["B", "C"]
["A", "D"]`
    },

    "Hash Table": {
        description: "A Hash Table stores data using key-value pairs.",
        code: `let student = {};

student["name"] = "Alex";
student["age"] = 20;
student["course"] = "BSIT";

console.log(student["name"]);
console.log(student["age"]);`,
        output: `Alex
20`
    },

    "Heap": {
        description: "A Heap is a tree-based data structure commonly used for priority queues.",
        code: `let minHeap = [];

function insert(value) {
    minHeap.push(value);
    minHeap.sort((a, b) => a - b);
}

insert(30);
insert(10);
insert(20);

console.log(minHeap);
console.log(minHeap[0]);`,
        output: `[10, 20, 30]

10`
    }

};


/* SHOW DATA STRUCTURE EXAMPLE */

function showExample(name) {
    const example = structureExamples[name];

    if (!example) return;

    document.getElementById("exampleTitle").textContent =
        name + " Example";

    document.getElementById("exampleDescription").textContent =
        example.description;

    document.getElementById("exampleCode").textContent =
        example.code;

    document.getElementById("exampleOutput").textContent =
        example.output;

    document.getElementById("exampleModal").style.display = "flex";
}


/* CLOSE EXAMPLE */

function closeExample() {
    document.getElementById("exampleModal").style.display = "none";
}


/* CLOSE MODAL WHEN CLICKING OUTSIDE */

document.getElementById("exampleModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeExample();
    }
});


/* =====================================
   SORTING VISUALIZER
===================================== */

const sortBars = document.getElementById("sortBars");
const arraySize = document.getElementById("arraySize");
const sizeValue = document.getElementById("sizeValue");
const sortSpeed = document.getElementById("sortSpeed");
const sortStatus = document.getElementById("sortStatus");
const startSort = document.getElementById("startSort");
const generateButton = document.getElementById("generateArray");
const sortAlgorithm = document.getElementById("sortAlgorithm");

const sortingCode = document.getElementById("sortingCode");
const codeDescription = document.getElementById("codeDescription");
const codeStep = document.getElementById("codeStep");

let numbers = [];
let bars = [];
let sorting = false;

const codeSamples = {

    bubble: {
        description: "Bubble Sort compares adjacent elements and swaps them when the left element is greater.",
        lines: [
            "for (let i = 0; i < array.length - 1; i++) {",
            "    for (let j = 0; j < array.length - i - 1; j++) {",
            "        if (array[j] > array[j + 1]) {",
            "            let temp = array[j];",
            "            array[j] = array[j + 1];",
            "            array[j + 1] = temp;",
            "        }",
            "    }",
            "}"
        ]
    },

    selection: {
        description: "Selection Sort finds the smallest element in the unsorted part and moves it to the front.",
        lines: [
            "for (let i = 0; i < array.length - 1; i++) {",
            "    let min = i;",
            "    for (let j = i + 1; j < array.length; j++) {",
            "        if (array[j] < array[min]) {",
            "            min = j;",
            "        }",
            "    }",
            "    let temp = array[i];",
            "    array[i] = array[min];",
            "    array[min] = temp;",
            "}"
        ]
    },

    insertion: {
        description: "Insertion Sort moves each element left until it reaches its correct position.",
        lines: [
            "for (let i = 1; i < array.length; i++) {",
            "    let key = array[i];",
            "    let j = i - 1;",
            "    while (j >= 0 && array[j] > key) {",
            "        array[j + 1] = array[j];",
            "        j--;",
            "    }",
            "    array[j + 1] = key;",
            "}"
        ]
    }
};


/* DISPLAY SORTING CODE */

function showCode(algorithm, activeLine = -1, step = "Waiting for sorting...") {
    const sample = codeSamples[algorithm];

    if (!sample) return;

    codeDescription.textContent = sample.description;

    sortingCode.innerHTML = sample.lines.map((line, index) => `
        <span class="code-line ${index === activeLine ? "highlight" : ""}">${escapeHTML(line)}</span>
    `).join("");

    codeStep.textContent = step;
}


/* ESCAPE HTML */

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


/* DELAY */

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


/* RENDER BARS */

function renderBars(active = [], sorted = []) {
    numbers.forEach((number, index) => {
        const bar = bars[index];
        if (!bar) return;

        bar.style.height = number + "%";
        bar.querySelector(".bar-label").textContent = number;

        bar.classList.toggle("comparing", active.includes(index));
        bar.classList.toggle("sorted", sorted.includes(index));
    });
}


/* GENERATE ARRAY */

function generateArray() {
    if (sorting) return;

    numbers = Array.from(
        { length: Number(arraySize.value) },
        () => Math.floor(Math.random() * 90) + 10
    );

    sortBars.innerHTML = "";
    bars = [];

    numbers.forEach(number => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = number + "%";

        const label = document.createElement("span");
        label.className = "bar-label";
        label.textContent = number;

        bar.appendChild(label);
        sortBars.appendChild(bar);
        bars.push(bar);
    });

    sortStatus.textContent = "New array generated!";
    showCode(sortAlgorithm.value);
}


/* ANIMATED SWAP */

async function swapBars(i, j, speed, sorted) {
    if (i === j) return;

    const oldPositions = new Map();

    bars.forEach(bar => {
        oldPositions.set(bar, bar.getBoundingClientRect().left);
    });

    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    [bars[i], bars[j]] = [bars[j], bars[i]];

    bars.forEach(bar => sortBars.appendChild(bar));

    bars.forEach(bar => {
        const oldLeft = oldPositions.get(bar);
        const newLeft = bar.getBoundingClientRect().left;

        bar.style.transition = "none";
        bar.style.transform = `translateX(${oldLeft - newLeft}px)`;
    });

    sortBars.offsetHeight;

    bars.forEach(bar => {
        bar.style.transition = `transform ${speed}ms ease`;
        bar.style.transform = "translateX(0)";
    });

    renderBars([], sorted);

    await wait(speed);

    bars.forEach(bar => {
        bar.style.transition = "";
        bar.style.transform = "";
    });
}


/* ARRAY CONTROLS */

arraySize.addEventListener("input", () => {
    sizeValue.textContent = arraySize.value;
    generateArray();
});

generateButton.addEventListener("click", generateArray);

sortAlgorithm.addEventListener("change", () => {
    showCode(sortAlgorithm.value);
});


/* START SORTING */

async function startSorting() {
    if (sorting || !numbers.length) return;

    sorting = true;

    startSort.disabled = true;
    generateButton.disabled = true;
    arraySize.disabled = true;
    sortAlgorithm.disabled = true;

    const algorithm = sortAlgorithm.value;
    const speed = Math.max(10, 510 - Number(sortSpeed.value));
    const sorted = [];

    sortStatus.textContent = "Sorting in progress...";

    try {

        /* BUBBLE SORT */

        if (algorithm === "bubble") {

            for (let i = 0; i < numbers.length - 1; i++) {

                for (let j = 0; j < numbers.length - i - 1; j++) {

                    renderBars([j, j + 1], sorted);

                    showCode(
                        "bubble",
                        2,
                        `Comparing ${numbers[j]} and ${numbers[j + 1]}`
                    );

                    await wait(speed);

                    if (numbers[j] > numbers[j + 1]) {

                        showCode(
                            "bubble",
                            3,
                            `Swapping ${numbers[j]} and ${numbers[j + 1]}`
                        );

                        await swapBars(j, j + 1, speed, sorted);
                    }
                }

                sorted.push(numbers.length - i - 1);
                renderBars([], sorted);
            }
        }

        /* SELECTION SORT */

        else if (algorithm === "selection") {

            for (let i = 0; i < numbers.length - 1; i++) {

                let min = i;

                for (let j = i + 1; j < numbers.length; j++) {

                    renderBars([min, j], sorted);

                    showCode(
                        "selection",
                        3,
                        `Checking ${numbers[j]} against current minimum ${numbers[min]}`
                    );

                    await wait(speed);

                    if (numbers[j] < numbers[min]) {
                        min = j;

                        showCode(
                            "selection",
                            4,
                            `New minimum found: ${numbers[min]}`
                        );
                    }
                }

                if (min !== i) {

                    showCode(
                        "selection",
                        7,
                        `Placing ${numbers[min]} at position ${i + 1}`
                    );

                    await swapBars(i, min, speed, sorted);
                }

                sorted.push(i);
                renderBars([], sorted);
            }
        }

        /* INSERTION SORT */

        else if (algorithm === "insertion") {

            for (let i = 1; i < numbers.length; i++) {

                let j = i;

                showCode(
                    "insertion",
                    1,
                    `Taking value ${numbers[i]} to insert into the sorted section`
                );

                while (j > 0 && numbers[j] < numbers[j - 1]) {

                    renderBars([j - 1, j], sorted);

                    showCode(
                        "insertion",
                        3,
                        `Comparing ${numbers[j]} with ${numbers[j - 1]}`
                    );

                    await wait(speed);

                    showCode(
                        "insertion",
                        4,
                        `Moving ${numbers[j - 1]} one position to the right`
                    );

                    await swapBars(j - 1, j, speed, sorted);

                    j--;
                }
            }
        }

        renderBars([], numbers.map((_, index) => index));

        sortStatus.textContent = "Sorting completed successfully!";

        showCode(
            algorithm,
            -1,
            "All elements are now sorted successfully!"
        );

    } catch (error) {

        console.error(error);
        sortStatus.textContent = "An error occurred during sorting.";

    } finally {

        sorting = false;

        startSort.disabled = false;
        generateButton.disabled = false;
        arraySize.disabled = false;
        sortAlgorithm.disabled = false;
    }
}

startSort.addEventListener("click", startSorting);

generateArray();
showCode("bubble");


/* =====================================
   SEARCHING VISUALIZER
===================================== */

const searchArray = document.getElementById("searchArray");
const searchTarget = document.getElementById("searchTarget");
const searchAlgorithm = document.getElementById("searchAlgorithm");
const searchStatus = document.getElementById("searchStatus");

let searchNumbers = [];
let searching = false;


/* GENERATE SEARCH ARRAY */

function generateSearchArray() {
    if (searching) return;

    searchNumbers = Array.from(
        {length: 12},
        (_, index) => (index + 1) * 5
    );

    renderSearchArray();

    searchStatus.textContent = "New sorted array generated.";
}


/* RENDER SEARCH ARRAY */

function renderSearchArray(active = -1, found = -1) {
    searchArray.innerHTML = "";

    searchNumbers.forEach((number, index) => {
        const item = document.createElement("div");

        item.className = "array-item";

        if (index === active) item.classList.add("active");
        if (index === found) item.classList.add("found");

        item.textContent = number;
        searchArray.appendChild(item);
    });
}


/* START SEARCHING */

async function startSearching() {
    if (searching) return;

    if (searchTarget.value.trim() === "") {
        searchStatus.textContent = "Enter a target number.";
        return;
    }

    const target = Number(searchTarget.value);
    const algorithm = searchAlgorithm.value;

    searching = true;

    document.getElementById("startSearch").disabled = true;
    document.getElementById("newSearchArray").disabled = true;

    let found = -1;

    try {

        /* LINEAR SEARCH */

        if (algorithm === "linear") {

            for (let i = 0; i < searchNumbers.length; i++) {

                renderSearchArray(i);

                searchStatus.textContent =
                    `Checking position ${i + 1}: ${searchNumbers[i]}`;

                await wait(350);

                if (searchNumbers[i] === target) {
                    found = i;
                    break;
                }
            }
        }

        /* BINARY SEARCH */

        else {

            let left = 0;
            let right = searchNumbers.length - 1;

            while (left <= right) {

                const mid = Math.floor((left + right) / 2);

                renderSearchArray(mid);

                searchStatus.textContent =
                    `Checking middle value: ${searchNumbers[mid]}`;

                await wait(450);

                if (searchNumbers[mid] === target) {
                    found = mid;
                    break;
                }

                if (searchNumbers[mid] < target) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }

        if (found !== -1) {

            renderSearchArray(-1, found);

            searchStatus.textContent =
                `Target ${target} found at position ${found + 1}!`;

        } else {

            renderSearchArray();

            searchStatus.textContent =
                `Target ${target} was not found.`;
        }

    } finally {

        searching = false;

        document.getElementById("startSearch").disabled = false;
        document.getElementById("newSearchArray").disabled = false;
    }
}


/* SEARCH BUTTON EVENTS */

document.getElementById("startSearch")
    .addEventListener("click", startSearching);

document.getElementById("newSearchArray")
    .addEventListener("click", generateSearchArray);

generateSearchArray();