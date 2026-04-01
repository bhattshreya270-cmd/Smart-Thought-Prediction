class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEndOfWord = true;
    }

    searchPrefix(prefix) {
        let node = this.root;
        for (let char of prefix) {
            if (!node.children[char]) return null;
            node = node.children[char];
        }
        return node;
    }

    collectWords(node, prefix, results) {
        if (node.isEndOfWord) results.push(prefix);

        for (let char in node.children) {
            this.collectWords(node.children[char], prefix + char, results);
        }
    }

    getSuggestions(prefix) {
        const results = [];
        const node = this.searchPrefix(prefix.toLowerCase());

        if (node) {
            this.collectWords(node, prefix.toLowerCase(), results);
        }

        return results;
    }
}


const trie = new Trie();

const words = [
    "apple","app","application","apply","apt",
    "bat","ball","banana","bank","basic",
    "cat","call","camera","care","career"
];

words.forEach(word => trie.insert(word));


const input = document.getElementById("prefixInput");
const results = document.getElementById("resultsContainer");
const clearBtn = document.getElementById("clearBtn");


function updateSuggestions() {
    const value = input.value.trim();
    results.innerHTML = "";

    if (value === "") {
        results.innerHTML = `<div class="placeholder-text">Start typing to see suggestions ✨</div>`;
        return;
    }

    
    results.innerHTML = `<div class="placeholder-text">Searching...</div>`;

    setTimeout(() => {
        let suggestions = trie.getSuggestions(value).slice(0, 8);

        results.innerHTML = "";

        if (suggestions.length === 0) {
            results.innerHTML = `<div class="placeholder-text">No matches found 😢</div>`;
            return;
        }

        suggestions.forEach(word => {
            const pill = document.createElement("div");
            pill.classList.add("suggestion-pill");

        
            pill.innerHTML = `<strong>${value}</strong>${word.slice(value.length)}`;


            pill.addEventListener("click", () => {
                input.value = word;
                updateSuggestions();
            });

            results.appendChild(pill);
        });

    }, 300);
}

input.addEventListener("input", updateSuggestions);

clearBtn.addEventListener("click", () => {
    input.value = "";
    updateSuggestions();
});

const text = "Smart Thought Prediction Using Trie";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typingText").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

document.getElementById("typingText").innerHTML = "";
typeEffect();