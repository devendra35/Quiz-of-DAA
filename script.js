


const questions = [

/* ---------------- UNIT 1: Foundation (Important & Repeated) ---------------- */

{
    question: "Big-O notation gives the __ of an algorithm.",
    options: ["Lower bound", "Average case", "Upper bound", "Exact value"],
    answer: 2
},
{
    question: "Which notation represents the tight bound of an algorithm?",
    options: ["Big-O", "Big-Ω", "Big-Θ", "Little-o"],
    answer: 2
},
{
    question: "Master theorem applies to:",
    options: ["Linear recurrences only", "Divide and Conquer recurrences", "Dynamic Programming", "Greedy problems"],
    answer: 1
},
{
    question: "Example of a non-polynomial time complexity:",
    options: ["O(n log n)", "O(n²)", "O(2ⁿ)", "O(n³)"],
    answer: 2
},
{
    question: "RAM model assumes:",
    options: ["All operations have equal cost", "Parallel execution", "Variable CPU cost", "Dynamic scheduling"],
    answer: 0
},
{
    question: "Recursion tree helps in:",
    options: ["Finding space complexity", "Solving recurrence relations", "Sorting arrays", "Searching arrays"],
    answer: 1
},

/* ---------------- UNIT 2: Basic & Iterative Algorithms ---------------- */

{
    question: "Time complexity of Euclid’s GCD algorithm?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: 1
},
{
    question: "Sequential search worst case time:",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 2
},
{
    question: "Which of these is a stable sorting algorithm?",
    options: ["Selection sort", "Bubble sort", "Heap sort", "Quick sort"],
    answer: 1
},
{
    question: "Which sorting algorithm has worst-case O(n²)?",
    options: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"],
    answer: 3
},

/* ---------------- UNIT 3: Divide & Conquer (Most Asked) ---------------- */

{
    question: "Binary Search requires:",
    options: ["Random array", "Sorted array", "Graph", "Tree"],
    answer: 1
},
{
    question: "Merge Sort worst case complexity:",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 1
},
{
    question: "Worst-case of Quick Sort occurs when:",
    options: ["Pivot is median", "Pivot is smallest/largest", "Using random pivot", "On sorted input"],
    answer: 1
},
{
    question: "Heapify operation takes:",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1
},
{
    question: "Order statistics problem deals with:",
    options: ["Sorting", "Finding kth smallest element", "Graph traversal", "Tree balancing"],
    answer: 1
},
{
    question: "Randomized Quick Sort expected time:",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    answer: 2
},

/* ---------------- UNIT 4: Greedy Algorithms (Frequently tested) ---------------- */

{
    question: "Fractional Knapsack uses:",
    options: ["DP", "Greedy", "Divide & Conquer", "Backtracking"],
    answer: 1
},
{
    question: "Kruskal’s algorithm uses which data structure?",
    options: ["Queue", "Stack", "Disjoint Set (Union-Find)", "Binary tree"],
    answer: 2
},
{
    question: "Prim’s algorithm starts from:",
    options: ["Random edge", "Minimum weight edge", "A selected source vertex", "Root of tree"],
    answer: 2
},
{
    question: "Dijkstra’s algorithm fails for:",
    options: ["Positive weights", "Zero weights", "Negative weights", "All of the above"],
    answer: 2
},
{
    question: "Huffman coding produces:",
    options: ["Infix code", "Postfix code", "Prefix-free code", "Suffix code"],
    answer: 2
},

/* ---------------- UNIT 5: Dynamic Programming (Most Repeated in TU) ---------------- */

{
    question: "DP works best when:",
    options: ["No recursion", "Overlapping subproblems exist", "Greedy property exists", "Graph exists"],
    answer: 1
},
{
    question: "Matrix Chain Multiplication uses:",
    options: ["Greedy", "DP", "Backtracking", "Recursion only"],
    answer: 1
},
{
    question: "Which is solved using DP?",
    options: ["Fractional knapsack", "0/1 Knapsack", "Dijkstra", "Kruskal"],
    answer: 1
},
{
    question: "Floyd-Warshall finds:",
    options: ["Minimum spanning tree", "All pairs shortest path", "Single source shortest path", "Topological order"],
    answer: 1
},
{
    question: "TSP dynamic programming complexity:",
    options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n²·2ⁿ)"],
    answer: 3
},

/* ---------------- UNIT 6: Backtracking ---------------- */

{
    question: "N-Queen problem is solved using:",
    options: ["Greedy", "DP", "Backtracking", "Branch and Bound"],
    answer: 2
},
{
    question: "Backtracking is useful for:",
    options: ["Optimization only", "Search and decision problems", "Sorting", "Searching"],
    answer: 1
},
{
    question: "Subset Sum problem with backtracking complexity:",
    options: ["Polynomial", "Linear", "Exponential", "Logarithmic"],
    answer: 2
},

/* ---------------- UNIT 7: Number Theoretic Algorithms ---------------- */

{
    question: "Extended Euclid algorithm returns:",
    options: ["Only gcd", "gcd and Bezout coefficients", "Prime factors", "LCM"],
    answer: 1
},
{
    question: "CRT (Chinese Remainder Theorem) is used for:",
    options: ["Sorting numbers", "Graph traversal", "Solving modular equations", "Encryption only"],
    answer: 2
},
{
    question: "Miller–Rabin is a:",
    options: ["Deterministic test", "Randomized primality test", "Sorting algorithm", "Graph algorithm"],
    answer: 1
},

/* ---------------- UNIT 8: NP Completeness ---------------- */

{
    question: "Problems solved in polynomial time belong to:",
    options: ["NP", "P", "NP-hard", "NP-complete"],
    answer: 1
},
{
    question: "Subset Sum is:",
    options: ["P", "NP", "NP-hard", "NP-complete"],
    answer: 3
},
{
    question: "SAT was proved NP-complete by:",
    options: ["Kruskal", "Cook", "Dijkstra", "Euclid"],
    answer: 1
},
{
    question: "NP-complete problems are:",
    options: ["Easy to solve", "Hard to verify", "Hard to solve but easy to verify", "Never solved"],
    answer: 2
},
{
    question: "Approximation algorithms give:",
    options: ["Exact optimal solution", "Always wrong answer", "Near-optimal solution", "Random solution"],
    answer: 2
},

/* EXTRA HIGH-IMPORTANT QUESTIONS */

{
    question: "Which algorithm is used to find Minimum Spanning Tree?",
    options: ["Dijkstra", "Floyd-Warshall", "Kruskal", "Bellman-Ford"],
    answer: 2
},
{
    question: "Time complexity of Build-Heap operation:",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    answer: 0
},
{
    question: "0/1 Knapsack uses:",
    options: ["Greedy", "DP", "Divide & Conquer", "Backtracking"],
    answer: 1
},
{
    question: "Which is not a characteristic of greedy algorithm?",
    options: ["Local choice", "Optimal substructure", "Backtracking", "Feasible solution"],
    answer: 2
},
{
    question: "DFS is used in which algorithm?",
    options: ["Kruskal", "Quick sort", "Backtracking", "Huffman coding"],
    answer: 2
},

];
let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    let q = questions[index];
    questionEl.innerHTML = (index + 1) + ". " + q.question;

    optionsEl.innerHTML = "";

    q.options.forEach((opt, i) => {
        let div = document.createElement("div");
        div.classList.add("option");
        div.innerText = opt;

        div.onclick = () => checkAnswer(div, i);

        optionsEl.appendChild(div);
    });
}

function checkAnswer(div, selected) {
    let q = questions[index];

    let allOptions = document.querySelectorAll(".option");
    allOptions.forEach(o => o.style.pointerEvents = "none");

    if (selected === q.answer) {
        div.classList.add("correct");
        score++;
    } else {
        div.classList.add("wrong");
        allOptions[q.answer].classList.add("correct");
    }
}

nextBtn.onclick = () => {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreEl.innerHTML = `${score} / ${questions.length}`;
}

function restartQuiz() {
    index = 0;
    score = 0;
    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
}

loadQuestion();
