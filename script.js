let capacity = 0;
let cache = new Map();
let hits = 0;
let misses = 0;

function initCache() {
    capacity = Number(document.getElementById("capacity").value);
    cache.clear();
    hits = 0;
    misses = 0;
    print("Cache initialized with capacity " + capacity);
}

function putValue() {
    let key = document.getElementById("key").value;
    let value = document.getElementById("value").value;

    if (capacity === 0) {
        print("Cache capacity is 0");
        return;
    }

    if (cache.has(key)) {
        cache.delete(key);
    } else if (cache.size === capacity) {
        let lruKey = cache.keys().next().value;
        cache.delete(lruKey);
        print("Evicted key: " + lruKey);
    }

    cache.set(key, value);
    showCache();
}

function getValue() {
    let key = document.getElementById("getKey").value;

    if (!cache.has(key)) {
        misses++;
        print("Cache MISS");
        return;
    }

    let value = cache.get(key);
    cache.delete(key);
    cache.set(key, value);
    hits++;
    print("Cache HIT → Value = " + value);
    showCache();
}

function showCache() {
    let text = "Cache (MRU → LRU):\n";
    let items = Array.from(cache.entries()).reverse();

    for (let [k, v] of items) {
        text += "[" + k + ":" + v + "] ";
    }

    text += "\n\nHits: " + hits + " | Misses: " + misses;
    print(text);
}

function print(msg) {
    document.getElementById("output").innerText = msg;
}
