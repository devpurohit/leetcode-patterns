# Generates content.js from structured page data.
import json
from pathlib import Path

nav = [
    {"id": "dispatch", "label": "How to start", "roi": "must", "blurb": "Pick a pattern from the problem"},
    {"id": "backtrack", "label": "Backtracking", "roi": "must", "blurb": "Try a choice, then undo it"},
    {"id": "pointers", "label": "Two pointers", "roi": "must", "blurb": "Two indices walking an array"},
    {"id": "bsearch", "label": "Binary search", "roi": "must", "blurb": "Throw away half the range"},
    {"id": "prefix", "label": "Prefix sums", "roi": "must", "blurb": "Turn a range into a subtraction"},
    {"id": "heaps", "label": "Heaps / Top-K", "roi": "must", "blurb": "Keep only the K winners"},
    {"id": "ll", "label": "Linked lists", "roi": "must", "blurb": "Dummy node, reverse, Floyd"},
    {"id": "dp", "label": "Dynamic programming", "roi": "must", "blurb": "Reuse answers to smaller cases"},
    {"id": "graphs", "label": "Graphs", "roi": "must", "blurb": "BFS, ordering, Union-Find"},
    {"id": "trees", "label": "Trees", "roi": "must", "blurb": "Pass info down or return it up"},
    {"id": "mono", "label": "Mono stack", "roi": "high", "blurb": "Next greater, histogram, window max"},
    {"id": "intervals", "label": "Intervals", "roi": "high", "blurb": "Sort, then sweep left to right"},
    {"id": "bits", "label": "Bit tricks", "roi": "high", "blurb": "XOR, lowest set bit, masks"},
    {"id": "trie", "label": "Trie", "roi": "high", "blurb": "A tree of prefixes"},
]


def h2(t):
    return {"type": "h2", "text": t}


def h3(t):
    return {"type": "h3", "text": t}


def p(t, muted=False):
    return {"type": "p", "text": t, "tone": "muted" if muted else "body"}


def ul(items):
    return {"type": "ul", "items": items}


def ol(items):
    return {"type": "ol", "items": items}


def callout(title, text, kind="idea"):
    return {"type": "callout", "title": title, "text": text, "kind": kind}


def table(headers, rows):
    return {"type": "table", "headers": headers, "rows": rows}


def snippet(code, title="Java"):
    return {"type": "snippet", "title": title, "code": code.strip("\n")}


def grid(cols):
    return {"type": "grid", "cols": cols}


def hero(kicker, title, text):
    return {"type": "hero", "kicker": kicker, "title": title, "text": text}


def example(title, story, setup, steps, result):
    return {
        "type": "example",
        "title": title,
        "story": story,
        "setup": setup,
        "steps": steps,
        "result": result,
    }


def problems(items):
    return {"type": "problems", "items": items}


def cards(items):
    return {"type": "cards", "items": items}


def weeks(items):
    return {"type": "weeks", "items": items}


def page(title, lede, blocks):
    return {"title": title, "lede": lede, "blocks": blocks}


pages = {}

pages["dispatch"] = page(
    "How to start",
    "Read the constraint first. The constraint names the pattern.",
    [
        hero(
            "A study site, not a codebook",
            "Learn the pattern, then write the Java.",
            "Each page explains one family of interview problems in plain English, walks one example by hand, then gives a Java template you can write from memory.",
        ),
        h3("How to use this"),
        ol([
            "Read the problem and underline the constraint: sorted? all combinations? shortest path? top K?",
            "Open the matching pattern page. Read the one-sentence idea and the worked example before the code.",
            "Write the Java template on paper once. Then solve two practice problems without looking back.",
        ]),
        h3("What the problem is hinting at"),
        table(
            ["If the problem looks like…", "Open this page", "First move"],
            [
                ["n is tiny (15–20) and they want every valid list", "Backtracking", "Decide if order matters before you code"],
                ["Sorted array, pair/triple, or a shrinking window", "Two pointers", "One index explores, the other repairs"],
                ["Longest / shortest subarray with a rule", "Two pointers", "Grow the right end; shrink the left when the rule breaks"],
                ["Subarray sum equals K, or add +d on a range", "Prefix sums", "Running total, then a HashMap lookup"],
                ["O(log n), min speed, min capacity, max distance", "Binary search", "Write a yes/no check that stays yes once it becomes yes"],
                ["Kth largest, merge K lists, running median", "Heaps / Top-K", "A heap of size K, not a full sort"],
                ["In-place linked list, cycle, reverse, k-group", "Linked lists", "Put a dummy node in front of every edit"],
                ["Number of ways / min cost, reuse rules", "Dynamic programming", "Same sub-problem will be asked again — cache it"],
                ["Islands, word ladder, shortest unweighted path", "Graphs", "BFS. Do not DFS a shortest-path question"],
                ["Courses, alien order, cycle in directed edges", "Graphs", "Kahn: process nodes with indegree 0"],
                ["Tree diameter, LCA, path sum, balanced?", "Trees", "Ask: does info go down, or come back up?"],
                ["Next greater, daily temps, histogram, window max", "Mono stack", "Store indices, pop losers, push the new index"],
                ["Merge meetings, min rooms, insert an interval", "Intervals", "Sort, then walk left to right once"],
                ["Every value twice except one, missing number", "Bit tricks", "XOR cancels pairs"],
                ["Prefix search, autocomplete, Word Search II", "Trie", "One node per character, shared prefixes"],
            ],
        ),
        h3("Jump to a pattern"),
        cards([
            {"id": "backtrack", "title": "Backtracking", "text": "Build a list by trying a choice, then undoing it."},
            {"id": "pointers", "title": "Two pointers", "text": "Two indices. One explores, one repairs."},
            {"id": "bsearch", "title": "Binary search", "text": "Throw away the half that cannot hold the answer."},
            {"id": "prefix", "title": "Prefix sums", "text": "A running total turns a range into subtraction."},
            {"id": "heaps", "title": "Heaps / Top-K", "text": "Keep only the K values that can still win."},
            {"id": "ll", "title": "Linked lists", "text": "Dummy node, reverse, and the fast/slow trick."},
            {"id": "dp", "title": "Dynamic programming", "text": "Answer a big case from answers you already have."},
            {"id": "graphs", "title": "Graphs", "text": "Waves (BFS), production lines (Kahn), names (Union-Find)."},
            {"id": "trees", "title": "Trees", "text": "Pass a budget down, or return a height up."},
            {"id": "mono", "title": "Mono stack", "text": "The stack only keeps candidates that can still win."},
            {"id": "intervals", "title": "Intervals", "text": "Sort once. Time only moves forward after that."},
            {"id": "bits", "title": "Bit tricks", "text": "XOR cancels twins. A mask is a tiny set."},
            {"id": "trie", "title": "Trie", "text": "A tree where each edge is one character."},
        ]),
        h3("A 4-week drill"),
        weeks([
            {"title": "Week 1 — arrays you can see", "text": "Sliding window, prefix sums, opposite-end pointers, and reverse a linked list. These show up as warmups."},
            {"title": "Week 2 — log n and Top-K", "text": "Binary search on the answer, a size-K heap, merge K lists, and LRU. Write the yes/no check before the loop."},
            {"title": "Week 3 — structure", "text": "Tree diameter and LCA, BFS / Union-Find / Kahn, then the four backtracking knobs (start, i vs i+1 vs 0, duplicates)."},
            {"title": "Week 4 — counting and geometry", "text": "0/1 vs unbounded DP, grid paths, LIS, histogram via a mono stack, and interval merge / rooms."},
        ]),
        grid([
            {
                "title": "Worth adding",
                "paras": [
                    "Heaps, linked-list reverse, and prefix sums are asked as often as classic backtracking. Skipping them is how strong candidates fail Easy/Medium warmups.",
                    "Also drill a plain stack: valid parentheses, decode string, basic calculator, asteroid collision. That stack is just pending work, not monotonic.",
                ],
            },
            {
                "title": "Safe to skip at first",
                "paras": [
                    "XOR trie, bitmask DP, and interval DP are real, but they are situational. Learn the 8-line idea, do not grind twenty variants.",
                    "Fenwick trees, segment trees, and KMP can wait unless the problem is explicitly a range-query or string-match implementation.",
                ],
            },
        ]),
        callout(
            "Java habits that save offers",
            "Always write mid as lo + (hi - lo) / 2. Copy a path with new ArrayList<>(path), never path itself. Backtrack with path.remove(path.size() - 1). A heap of pairs needs a Comparator. Window length on a closed range is r - l + 1.",
            "tip",
        ),
    ],
)

pages["backtrack"] = page(
    "Backtracking",
    "Build an answer one choice at a time. If the choice is wrong, undo it and try the next one.",
    [
        callout(
            "In one sentence",
            "You are walking a decision tree. At each step you pick a number (or a cell, or a character), recurse, then take that pick back so the next sibling can try.",
        ),
        h3("What this actually means"),
        p("Imagine packing a suitcase. You put in a shirt, see if the rest still fits, then take the shirt back out and try a jacket instead. That put-in / take-out pair is backtracking."),
        p("In code the suitcase is a List called path. You path.add(x), call dfs(...), then path.remove(path.size() - 1). The recursive call explores “life with x in the suitcase.” The remove explores “life without it, or with a different x.”"),
        p("Almost every backtracking bug is the same bug: you forgot which choices are still legal. The legal set is controlled by three knobs."),
        ul([
            "Where the for-loop starts. From start means “only the leftover suffix.” From 0 means “the whole array again.”",
            "What you pass into the recursive call. i + 1 spends this index. i lets you spend it again. 0 plus a used[] array is permutations.",
            "How you skip duplicates. Sort first. At the same depth, do not start a second branch with the same value.",
        ]),
        h3("The four families"),
        table(
            ["You want", "Loop", "Recurse with", "Stop when"],
            [
                ["All subsets (order does not matter)", "for i = start .. n-1", "i + 1", "Every node can be an answer, or wait until i == n"],
                ["Combinations of size k", "for i = start .. n-1", "i + 1", "path.size() == k"],
                ["Combinations that may reuse a number (coins)", "for i = start .. n-1", "i  (same index again)", "remaining == 0"],
                ["Permutations (order matters)", "for i = 0 .. n-1", "0, and used[i] = true", "path.size() == n"],
            ],
        ),
        p("Read i vs i+1 vs 0 out loud: i+1 means this index is spent. i means this index may be spent again. 0 plus used[] means every unused index is a child, because order matters."),
        example(
            "All subsets of [1, 2, 3]",
            "We want every subset, including the empty one. Order does not matter, so [1,2] and [2,1] are the same subset. That means we only walk forward — once we pass 2, we never pick 1 again.",
            "nums = [1, 2, 3]",
            [
                "Start at index 0 with path = []. Record [] immediately, then try 1, then 2, then 3.",
                "Pick 1. path = [1]. Record [1]. From here the leftover numbers are 2 and 3.",
                "Pick 2 after 1. path = [1, 2]. Record [1, 2]. Only 3 is left, so pick 3 → [1, 2, 3], then undo.",
                "Undo 2, pick 3 after 1. path = [1, 3]. Record it. Nothing is left after 3.",
                "Undo back to []. Skip 1 this time, pick 2. Record [2], then [2, 3].",
                "Finally pick only 3. Record [3]. Done. Eight subsets, which is 2^3.",
            ],
            "[[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]",
        ),
        h3("Java template"),
        snippet(
            r'''
void dfs(int start, List<Integer> path, List<List<Integer>> ans, int[] a) {
    ans.add(new ArrayList<>(path));          // copy, never store path itself
    for (int i = start; i < a.length; i++) {
        if (i > start && a[i] == a[i - 1]) {
            continue;                        // same depth, same value → skip
        }
        path.add(a[i]);
        dfs(i + 1, path, ans, a);            // i + 1 spends this index
        path.remove(path.size() - 1);        // undo
    }
}

// Permutations: loop from 0, skip used[i].
// After sorting, skip a twin unless the previous twin is already on this path:
// if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;
'''
        ),
        h3("Practice"),
        problems([
            {"title": "78. Subsets", "url": "https://leetcode.com/problems/subsets/", "why": "The example above. Record at every node. Recurse with i + 1."},
            {"title": "39. Combination Sum", "url": "https://leetcode.com/problems/combination-sum/", "why": "You may reuse a number, so recurse with i, not i + 1. Stop when remaining hits 0."},
            {"title": "46. Permutations", "url": "https://leetcode.com/problems/permutations/", "why": "Order matters. Loop from 0 every time and mark used[i]."},
            {"title": "90. Subsets II", "url": "https://leetcode.com/problems/subsets-ii/", "why": "Duplicates. Sort, then skip a[i] == a[i-1] at the same depth."},
        ]),
        callout(
            "Common mistakes",
            "ans.add(path) stores a live list that later undos will empty. Always new ArrayList<>(path). Forgetting the undo line leaves the next sibling with a dirty path. Passing 0 without a used[] array regenerates the same combination in every order.",
            "warn",
        ),
    ],
)

pages["pointers"] = page(
    "Two pointers",
    "Two indices share the work. One explores. The other is the cheapest repair.",
    [
        callout(
            "In one sentence",
            "You rarely need to look at every pair. If the array has structure — sorted, a window, a list with two speeds — one pointer can throw away a whole family of answers at a time.",
        ),
        h3("What this actually means"),
        p("“Two pointers” is not one algorithm. It is the idea that two indices, moving only forward (or inward), can replace a nested loop."),
        p("Opposite ends: the array is sorted. A sum that is too small can only get bigger by moving the left index right. A sum that is too large can only get smaller by moving the right index left."),
        p("A window [left, right]: right only grows. left only grows. The window is “the unique stretch ending at right that still obeys the rule.” You never shrink left “just in case.” You shrink it when the rule is broken (longest window) or while the rule still holds (shortest window)."),
        p("Fast and slow: both walk the same list. Fast takes two steps, slow takes one. When fast hits the end, slow is in the middle. If they meet earlier, there is a cycle."),
        h3("Which flavor am I in?"),
        table(
            ["Flavor", "Loop", "How they move", "Usual bug"],
            [
                ["Opposite ends (2-sum, container)", "while (l < r)", "Too small → l++. Too big → r--", "Using l <= r, which pairs an element with itself"],
                ["Longest valid window", "for r; while invalid: l++", "Score after the window is valid again", "Scoring before you shrink — you count an illegal window"],
                ["Shortest valid window", "for r; while valid: score, then l++", "Score inside the shrink loop", "Scoring after the while — the window is already illegal"],
                ["Fixed size K", "add a[r]; if size > K, drop a[l]", "Score only when the size is exactly K", "Scoring the first K-1 warmup steps"],
                ["Fast / slow", "while (fast != null && fast.next != null)", "slow = slow.next; fast = fast.next.next", "Not null-checking fast.next before the double step"],
                ["In-place write", "for r in 0..n-1", "If we keep a[r], write it at a[l] and l++", "Returning l+1. l already is the new length"],
            ],
        ),
        example(
            "Two sum on a sorted array",
            "Find two numbers that add to 13. Because the array is sorted, we do not need a HashMap. We start at both ends and squeeze.",
            "nums = [1, 2, 4, 7, 11, 15], target = 13",
            [
                "l = 0 (1), r = 5 (15). Sum = 16, too big, so the 15 cannot pair with anything this large or larger. r moves to 11.",
                "1 + 11 = 12, too small. The 1 cannot pair with anything this small or smaller. l moves to 2.",
                "2 + 11 = 13. Hit. Record (2, 11). Then l++ and r-- and skip any duplicates sitting next to them.",
            ],
            "pair (2, 11)",
        ),
        example(
            "Longest window with at most 2 distinct characters",
            "This is the “longest valid” template. Right always eats the next character. Left only moves when the window has too many distinct characters.",
            "s = \"eceba\", k = 2",
            [
                "r=0, window = e. 1 distinct. Length 1.",
                "r=1, window = ec. 2 distinct. Length 2.",
                "r=2, window = ece. Still {e,c}. Length 3.",
                "r=3, window = eceb. Now {e,c,b} — 3 distinct. Shrink left until we drop one kind: drop the leading e, still 3; drop c, now {e,b}. Window is eb.",
                "r=4, window = eba. 3 distinct again. Shrink to ba. Best length we saw was 3 (\"ece\").",
            ],
            "3  (the substring \"ece\")",
        ),
        h3("Java template"),
        snippet(
            r'''
// Longest valid window: repair first, then score.
int l = 0, ans = 0;
for (int r = 0; r < a.length; r++) {
    add(a[r]);
    while (invalid()) {
        remove(a[l]);
        l++;
    }
    ans = Math.max(ans, r - l + 1);
}

// Shortest valid window: score, then tighten.
int l = 0, ans = Integer.MAX_VALUE;
for (int r = 0; r < a.length; r++) {
    add(a[r]);
    while (valid()) {
        ans = Math.min(ans, r - l + 1);
        remove(a[l]);
        l++;
    }
}

// Opposite-end two sum on a sorted array.
int l = 0, r = a.length - 1;
while (l < r) {
    int sum = a[l] + a[r];
    if (sum == target) {
        // record, then l++; r--; skip duplicates with inner whiles
    } else if (sum < target) {
        l++;
    } else {
        r--;
    }
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "167. Two Sum II", "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", "why": "The opposite-end example. Move the side that can improve the sum."},
            {"title": "3. Longest Substring Without Repeating Characters", "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/", "why": "Longest valid window. A HashMap or count array tells you when a character is duplicated."},
            {"title": "76. Minimum Window Substring", "url": "https://leetcode.com/problems/minimum-window-substring/", "why": "Shortest valid window. Score inside the shrink loop."},
            {"title": "141. Linked List Cycle", "url": "https://leetcode.com/problems/linked-list-cycle/", "why": "Fast and slow. If they meet, there is a cycle."},
        ]),
        callout(
            "Common mistakes",
            "Window length on a closed range [l, r] is r - l + 1, not r - l. If the constraint is on a subsequence (skip-allowed), a window is the wrong tool — the elements have to be contiguous for a window to mean anything.",
            "warn",
        ),
    ],
)

pages["bsearch"] = page(
    "Binary search",
    "Keep a range that still contains the answer. Each test throws away the half where the answer cannot live.",
    [
        callout(
            "In one sentence",
            "You are not “finding an index.” You are discarding the half of the range that is impossible, using a yes/no question that becomes true and stays true.",
        ),
        h3("What this actually means"),
        p("Classic binary search on a sorted array is only one use. The same loop works on the answer itself: “what is the smallest eating speed that finishes the bananas in H hours?” You do not search the array. You search the number line of possible speeds."),
        p("That works only when the check is monotonic. Monotonic means: once a speed is fast enough, every faster speed is also fast enough. If that sentence is false, binary search is the wrong tool, even if the problem “looks log n.”"),
        p("There are two loop shapes. Do not mix them."),
        ul([
            "while (lo <= hi) with lo = mid + 1 and hi = mid - 1. Both sides throw mid away. Good for exact match.",
            "while (lo < hi) with hi = mid on the “keep mid” side. The two ends walk toward each other and meet on the first yes. Good for “first speed that works.”",
        ]),
        h3("The two templates"),
        table(
            ["You want", "Loop", "If the check is yes", "What you return"],
            [
                ["The index of an exact value", "while (lo <= hi)", "return mid", "If you exit the loop, lo is the insertion point"],
                ["The first value that works (minimize)", "while (lo < hi)", "hi = mid  (keep mid, try smaller)", "lo. If lo == n, nothing worked"],
                ["The last value that still works (maximize)", "while (lo < hi)", "lo = mid + 1 after a yes, or bias mid up if you assign lo = mid", "lo - 1, or lo if you used the biased-mid form"],
            ],
        ),
        p("Never write lo = mid with a floor mid. When lo and hi are one apart, floor(mid) equals lo, so the range never shrinks and the loop never ends. If you must assign lo = mid, compute mid = lo + (hi - lo + 1) / 2 so mid leans toward hi."),
        example(
            "First speed that finishes the bananas",
            "Koko has piles [3, 6, 7, 11] and 8 hours. Each hour she eats from one pile at speed x. We want the smallest x that still finishes in 8 hours. The check can(x) is: “does speed x finish on time?” can(1) is false, can(4) is true, and every speed above 4 is also true. That staircase is why binary search works.",
            "piles = [3, 6, 7, 11], hours = 8, search x in [1, 12)",
            [
                "lo = 1, hi = 12. mid = 6. Hours needed at speed 6: 1+1+2+2 = 6 ≤ 8, so 6 works. Throw away everything above 6: hi = 6.",
                "lo = 1, hi = 6. mid = 3. Hours at speed 3: 1+2+3+4 = 10 > 8, so 3 fails. Throw away 3 and below: lo = 4.",
                "lo = 4, hi = 6. mid = 5. Hours at speed 5: 1+2+2+3 = 8 ≤ 8, yes. hi = 5.",
                "lo = 4, hi = 5. mid = 4. Hours at speed 4: 1+2+2+3 = 8 ≤ 8, yes. hi = 4.",
                "lo == hi == 4. Stop. 4 is the first speed that works.",
            ],
            "4",
        ),
        example(
            "Lower bound on a sorted array",
            "Find the first index where the value is at least 5. Same loop, but the check is a[mid] >= 5 instead of can(mid).",
            "a = [1, 3, 5, 5, 7, 9], target = 5",
            [
                "lo = 0, hi = 6. mid = 3, a[3] = 5 ≥ 5, yes, so hi = 3. We keep index 3 because an earlier 5 might still exist.",
                "lo = 0, hi = 3. mid = 1, a[1] = 3 < 5, no, so lo = 2.",
                "lo = 2, hi = 3. mid = 2, a[2] = 5 ≥ 5, yes, hi = 2.",
                "lo == hi == 2. That is the first 5.",
            ],
            "index 2",
        ),
        h3("Java template"),
        snippet(
            r'''
// Smallest x such that can(x) is true. Range is [lo, hi).
int lo = minX, hi = maxX + 1;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;   // never (lo + hi) / 2
    if (can(mid)) {
        hi = mid;                   // mid works → try smaller
    } else {
        lo = mid + 1;               // mid fails → need larger
    }
}
return lo;                          // first yes

// First index i with a[i] >= target (lower bound).
int lo = 0, hi = a.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= target) {
        hi = mid;
    } else {
        lo = mid + 1;
    }
}
// lo == a.length means every value was smaller.

// Last yes, when you assign lo = mid. Bias mid UP or the loop never ends.
int mid = lo + (hi - lo + 1) / 2;
'''
        ),
        h3("Other shapes you will see"),
        p("Rotated sorted array: exactly one half is still sorted (unless there are duplicates). If the target sits inside the sorted half, throw the other half away. If a[lo] == a[mid] == a[hi], you cannot tell which half is sorted — step lo++ and continue."),
        p("Peak / bitonic array: if a[mid] < a[mid + 1], a peak lives to the right, so lo = mid + 1. Otherwise the slope is already falling and hi = mid. This is “first true” on the question “has the array started falling?”"),
        h3("Practice"),
        problems([
            {"title": "704. Binary Search", "url": "https://leetcode.com/problems/binary-search/", "why": "Exact match. while (lo <= hi), throw mid away on both sides."},
            {"title": "35. Search Insert Position", "url": "https://leetcode.com/problems/search-insert-position/", "why": "Lower bound. The insertion index is the first i with a[i] >= target."},
            {"title": "875. Koko Eating Bananas", "url": "https://leetcode.com/problems/koko-eating-bananas/", "why": "The worked example. Search the speed, not the piles."},
            {"title": "410. Split Array Largest Sum", "url": "https://leetcode.com/problems/split-array-largest-sum/", "why": "Minimize the max bucket. can(x) = “can I split into m parts each summing to ≤ x?”"},
        ]),
        callout(
            "Common mistakes",
            "Mixing while (lo <= hi) with hi = mid. Mixing while (lo < hi) with hi = mid - 1. Both can skip the answer or loop forever. Write the discard rule so that the half you throw away cannot contain the answer, then pick the matching loop.",
            "warn",
        ),
    ],
)

pages["prefix"] = page(
    "Prefix sums",
    "A running total turns “sum from i to j” into one subtraction, and “is there a subarray summing to K” into a HashMap lookup.",
    [
        callout(
            "In one sentence",
            "If you know the total from the start through j, and the total from the start through i-1, their difference is the subarray in between.",
        ),
        h3("What this actually means"),
        p("Stand at the checkout and watch a running total. After 3 items the tape says 10. After 7 items it says 25. The four items in the middle cost 15. You did not add those four again. You subtracted two prefix totals."),
        p("The interview twist is “how many subarrays sum to K,” including negative numbers. A shrinking window cannot do that, because adding a negative can make the sum smaller, so “too big, shrink left” is a lie. Instead you ask: have I seen a previous running total equal to current - K? If yes, the stretch between that moment and now sums to K."),
        p("A difference array is the inverse trick. To add d on a range [L, R], write +d at L and −d at R+1. One later prefix pass rebuilds the whole array. That is how car pooling and range-booking problems stay O(n)."),
        example(
            "How many subarrays sum to 3",
            "Walk left to right, keep the running total p, and a map of “how many times I have already seen this p.” Query the map before you insert the current p.",
            "nums = [1, 2, 3, -2, 3], k = 3. Start with map {0: 1} (the empty prefix).",
            [
                "x=1, p=1. Have I seen p-k = -2? No. Insert 1. ans = 0.",
                "x=2, p=3. Have I seen 0? Yes, once (the empty prefix). The subarray [1,2] sums to 3. ans = 1. Insert 3.",
                "x=3, p=6. Have I seen 3? Yes. The subarray [3] sums to 3. ans = 2. Insert 6.",
                "x=-2, p=4. Have I seen 1? Yes. The subarray [2,3,-2] sums to 3. ans = 3. Insert 4.",
                "x=3, p=7. Have I seen 4? Yes. The subarray [3] at the end sums to 3. ans = 4. Insert 7.",
            ],
            "4 subarrays: [1,2], [3], [2,3,-2], [3]",
        ),
        h3("The index convention"),
        p("The least confusing layout is a prefix array one longer than nums: p[0] = 0, p[i] = nums[0] + … + nums[i-1]. Then the inclusive sum from i to j is p[j+1] - p[i]. Mixing this with “p[i] includes nums[i]” is the usual off-by-one."),
        h3("Java template"),
        snippet(
            r'''
// Count subarrays whose sum equals k. Works with negatives.
Map<Integer, Integer> seen = new HashMap<>();
seen.put(0, 1);                          // empty prefix
int p = 0, ans = 0;
for (int x : nums) {
    p += x;
    ans += seen.getOrDefault(p - k, 0);  // query first
    seen.put(p, seen.getOrDefault(p, 0) + 1);
}

// Add d to every index in inclusive [L, R], then rebuild.
int[] diff = new int[n + 1];
for (int[] u : updates) {
    int L = u[0], R = u[1], d = u[2];
    diff[L] += d;
    diff[R + 1] -= d;
}
int cur = 0;
for (int i = 0; i < n; i++) {
    cur += diff[i];
    a[i] += cur;
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "560. Subarray Sum Equals K", "url": "https://leetcode.com/problems/subarray-sum-equals-k/", "why": "The worked example. Query the map, then insert."},
            {"title": "303. Range Sum Query - Immutable", "url": "https://leetcode.com/problems/range-sum-query-immutable/", "why": "Build p once. Each query is p[j+1] - p[i]."},
            {"title": "1094. Car Pooling", "url": "https://leetcode.com/problems/car-pooling/", "why": "Difference array on the timeline. +passengers at start, −passengers at end."},
            {"title": "238. Product of Array Except Self", "url": "https://leetcode.com/problems/product-of-array-except-self/", "why": "A prefix product from the left times a prefix product from the right, excluding i."},
        ]),
        callout(
            "Common mistakes",
            "Inserting p into the map before you query it. That counts the empty subarray when k is 0, or double-counts. For a longest-subarray version, store the first index of each prefix and never overwrite it with a later one.",
            "warn",
        ),
    ],
)

pages["heaps"] = page(
    "Heaps / Top-K",
    "A heap does not sort the array. It keeps the boundary of the answer set.",
    [
        callout(
            "In one sentence",
            "For the K largest numbers, the only boundary you care about is “the smallest of those K.” That is a min-heap of size K. Anything bigger than the boundary kicks the boundary out.",
        ),
        h3("What this actually means"),
        p("Sorting the whole array to find the 3rd largest number is legal and slow to talk about when n is huge or the numbers arrive as a stream. A heap of size K does the same job in n log K."),
        p("Java’s PriorityQueue is a min-heap by default: peek() is the smallest. For K largest, that is what you want — the root is the Kth largest, the thing you are ready to evict. For K smallest, pass Collections.reverseOrder() so the root is the largest of the small ones."),
        p("Two heaps sit next to each other for a running median. The lower half is a max-heap (biggest of the small numbers). The upper half is a min-heap (smallest of the big numbers). After every insert you rebalance so their sizes differ by at most one."),
        example(
            "2nd largest in [3, 2, 1, 5, 6, 4]",
            "Keep a min-heap of size 2. After every push, if the heap is bigger than 2, throw away the smallest. What remains are the two largest so far, and the root is the smaller of those two — the 2nd largest.",
            "nums = [3, 2, 1, 5, 6, 4], k = 2",
            [
                "Push 3. Heap = [3].",
                "Push 2. Heap = [2, 3]. Size is 2, keep both.",
                "Push 1. Heap = [1, 2, 3]. Size 3 > 2, pop 1. Heap = [2, 3].",
                "Push 5. Heap = [2, 3, 5], pop 2. Heap = [3, 5].",
                "Push 6. Heap = [3, 5, 6], pop 3. Heap = [5, 6].",
                "Push 4. Heap = [4, 5, 6], pop 4. Heap = [5, 6]. Root is 5.",
            ],
            "5",
        ),
        h3("Java template"),
        snippet(
            r'''
// Kth largest: min-heap of size k. The root is the answer.
PriorityQueue<Integer> heap = new PriorityQueue<>();
for (int x : nums) {
    heap.offer(x);
    if (heap.size() > k) {
        heap.poll();
    }
}
return heap.peek();

// Merge K sorted lists. Store (value, listIndex) and a Comparator.
PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
// offer the head of each list, then after each poll offer that list's next node.

// Running median: max-heap lo, min-heap hi. Sizes differ by at most 1.
PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
PriorityQueue<Integer> hi = new PriorityQueue<>();
'''
        ),
        h3("When a heap is the wrong tool"),
        p("Sliding window maximum looks like a heap problem. It is not the heap they want. A later equal (or larger) value expires later, so a decreasing deque of indices is the invariant. A heap needs lazy deletes and a messier story."),
        h3("Practice"),
        problems([
            {"title": "215. Kth Largest Element in an Array", "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/", "why": "The worked example. Size-K min-heap, or Quickselect if they demand average linear."},
            {"title": "23. Merge k Sorted Lists", "url": "https://leetcode.com/problems/merge-k-sorted-lists/", "why": "Heap of current heads. After you pop a node, push its next."},
            {"title": "295. Find Median from Data Stream", "url": "https://leetcode.com/problems/find-median-from-data-stream/", "why": "Two heaps. Rebalance after every insert."},
            {"title": "347. Top K Frequent Elements", "url": "https://leetcode.com/problems/top-k-frequent-elements/", "why": "Count first, then a size-K heap on frequency. Bucket sort is the O(n) alternative."},
        ]),
        callout(
            "Common mistakes",
            "a[0] - b[0] as a Comparator overflows on large ints. Use Integer.compare(a[0], b[0]). Forgetting to rebalance the two median heaps after an insert leaves peek() on the wrong side.",
            "warn",
        ),
    ],
)

pages["ll"] = page(
    "Linked lists",
    "A dummy node makes the first node as easy to edit as a middle one. Reverse is three pointers rotating one splice.",
    [
        callout(
            "In one sentence",
            "Put a fake head in front of every mutation. Reverse by saving next, pointing backward, then advancing. Detect a cycle with a fast pointer that jumps two nodes.",
        ),
        h3("What this actually means"),
        p("Arrays let you write a[i] = …. A list only lets you change .next. That is why “delete the head” and “delete a middle node” look like different problems until you add a dummy node whose .next is the real head. Now every delete is “skip the next node,” including the first one."),
        p("Reverse is not a trick. You hold three names: prev, cur, nxt. nxt remembers the rest of the list so you do not lose it. cur.next = prev points the arrow backward. Then everyone steps forward once."),
        p("Floyd’s cycle check: slow walks one, fast walks two. If there is a loop they meet. The meeting point is not the entrance. To find the entrance, put one pointer back at the head and walk both at speed one. They meet at the start of the cycle."),
        example(
            "Reverse 1 → 2 → 3 → 4",
            "We start with prev = null and cur = 1. Each step flips one arrow.",
            "head = 1 → 2 → 3 → 4 → null",
            [
                "cur = 1. Save nxt = 2. Point 1.next at null. Move: prev = 1, cur = 2. List so far: 1 → null, and 2 → 3 → 4 still intact.",
                "cur = 2. Save nxt = 3. Point 2.next at 1. Move: prev = 2, cur = 3. Now 2 → 1 → null.",
                "cur = 3. Save nxt = 4. Point 3.next at 2. Now 3 → 2 → 1 → null.",
                "cur = 4. Save nxt = null. Point 4.next at 3. Now 4 → 3 → 2 → 1 → null. cur becomes null, loop ends.",
                "prev is the new head: 4.",
            ],
            "4 → 3 → 2 → 1",
        ),
        h3("Java template"),
        snippet(
            r'''
ListNode dummy = new ListNode(0, head);   // every mutate starts here

ListNode prev = null, cur = head;
while (cur != null) {
    ListNode nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
}
// prev is the new head. Returning cur is the classic bug (it is null).

// Floyd: find the cycle entrance, or null if none.
ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) {
        ListNode p = head;
        while (p != slow) {
            p = p.next;
            slow = slow.next;
        }
        return p;
    }
}
return null;
'''
        ),
        h3("Practice"),
        problems([
            {"title": "206. Reverse Linked List", "url": "https://leetcode.com/problems/reverse-linked-list/", "why": "The worked example. Three pointers, return prev."},
            {"title": "21. Merge Two Sorted Lists", "url": "https://leetcode.com/problems/merge-two-sorted-lists/", "why": "Dummy tail. Always attach the leftover list after the loop."},
            {"title": "142. Linked List Cycle II", "url": "https://leetcode.com/problems/linked-list-cycle-ii/", "why": "Floyd, then the second walk from the head."},
            {"title": "25. Reverse Nodes in k-Group", "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/", "why": "Walk k nodes. If you cannot, leave the tail alone. Reverse that slice and stitch it back."},
        ]),
        callout(
            "Common mistakes",
            "Losing nxt before you flip cur.next. Returning cur after a reverse (always null). Using the Floyd meeting point as the cycle entrance without the second phase. After a delete, do not move prev — the new cur is unexamined.",
            "warn",
        ),
    ],
)

pages["dp"] = page(
    "Dynamic programming",
    "The big answer is made of answers you have already computed. The only real decision is which smaller answers are legal parents.",
    [
        callout(
            "In one sentence",
            "Draw the recursion tree first. If the same sub-problem shows up more than once, store its answer. The loop order is just “visit a parent only after its children are ready.”",
        ),
        h3("What this actually means"),
        p("“DP” is not a data structure. It is the decision to remember. Climbing 4 stairs by taking 1 or 2 at a time asks “how many ways to finish from stair 2?” over and over. Compute that once."),
        p("The family changes when the reuse rule changes. If each item may be used at most once (0/1 knapsack), walk the capacity downward so you read yesterday’s row, not a write you just made. If an item may be used again (coin change), walk capacity upward so today’s writes are visible."),
        p("If they want the actual lists, that is backtracking. If they want a count or a min cost, memoize the same tree — or write the bottom-up loops below."),
        example(
            "Coin change: fewest coins for amount 11",
            "Coins [1, 5, 6], amount 11. dp[x] = fewest coins to make x. You may reuse a coin, so this is unbounded. Start with dp[0] = 0 and everything else as “impossible.”",
            "coins = [1, 5, 6], amount = 11",
            [
                "After coin 1: every amount x costs x coins of 1. dp = [0,1,2,3,4,5,6,7,8,9,10,11].",
                "Offer coin 5. For x = 5, dp[5] = min(5, dp[0]+1) = 1. For x = 10, dp[10] = min(10, dp[5]+1) = 2. And so on.",
                "Offer coin 6. For x = 6, dp[6] = min(current 2, dp[0]+1) = 1. For x = 11, dp[11] = min(3, dp[5]+1) = 2 — one 6 and one 5.",
            ],
            "2 coins  (5 + 6)",
        ),
        h3("The loop-direction rule"),
        table(
            ["Family", "What a state means", "Inner loop", "Why"],
            [
                ["0/1 knapsack, subset sum", "dp[cap] after considering this item at most once", "cap from W down to w", "Descending reads the previous item’s row"],
                ["Unbounded knapsack, coin change", "dp[cap] allowing reuse of this item", "cap from w up to W", "Ascending reads writes you just made"],
                ["#ways, order does not matter", "combinations", "outer coins, inner amount", "{1,2} is not counted again as {2,1}"],
                ["#ways, order matters", "permutations", "outer amount, inner coins", "Climb stairs, concatenate words"],
                ["Grid min path", "dp[r][c] from above / left", "rows, then cols", "Walls block; in-place is fine"],
                ["LIS", "best length ending at i", "j < i and a[j] < a[i]", "Subsequence, not subarray — a window is wrong"],
            ],
        ),
        h3("Java template"),
        snippet(
            r'''
// 0/1: each item at most once. Walk capacity downward.
for (int[] item : items) {
    int w = item[0], v = item[1];
    for (int cap = W; cap >= w; cap--) {
        dp[cap] = Math.max(dp[cap], dp[cap - w] + v);
    }
}

// Unbounded: item may be reused. Walk capacity upward.
for (int[] item : items) {
    int w = item[0], v = item[1];
    for (int cap = w; cap <= W; cap++) {
        dp[cap] = Math.max(dp[cap], dp[cap - w] + v);
    }
}

// Interval DP: finish every shorter segment before a longer one.
for (int len = 2; len <= n; len++) {
    for (int i = 0; i + len - 1 < n; i++) {
        int j = i + len - 1;
        for (int k = i; k < j; k++) {
            dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + cost(i, k, j));
        }
    }
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "322. Coin Change", "url": "https://leetcode.com/problems/coin-change/", "why": "Unbounded min coins. Walk amount upward. “Impossible” stays a sentinel, not 0."},
            {"title": "518. Coin Change II", "url": "https://leetcode.com/problems/coin-change-ii/", "why": "Number of combinations. Outer loop is coins so order does not matter."},
            {"title": "198. House Robber", "url": "https://leetcode.com/problems/house-robber/", "why": "0/1 on a line. dp[i] = max(skip i, take i + dp[i-2])."},
            {"title": "300. Longest Increasing Subsequence", "url": "https://leetcode.com/problems/longest-increasing-subsequence/", "why": "O(n²) nested, or patience sorting with a tails array and binary search."},
        ]),
        callout(
            "Common mistakes",
            "Walking capacity the wrong way silently reuses (or forbids) an item. Using a window for a subsequence question. Returning 0 for “impossible” when 0 is also a legal amount. If n ≤ 16 and the state is “which subset,” that is bitmask DP — situational, not week-one material.",
            "warn",
        ),
    ],
)

pages["graphs"] = page(
    "Graphs",
    "A graph question is almost always one of three machines: a wavefront (BFS), a production line (Kahn), or a name-tag (Union-Find).",
    [
        callout(
            "In one sentence",
            "BFS answers “how many steps.” Kahn answers “in what order, and is there a cycle.” Union-Find answers “are these two already the same component?”",
        ),
        h3("What this actually means"),
        p("BFS is a wave. You stand at the start and the first time you touch a room, that is the shortest unweighted path to it. Mark a room visited when you put it on the queue, not when you take it off. Otherwise the same room gets queued many times."),
        p("If many cells start “on fire” (rotting oranges, walls and gates), enqueue every source at distance 0 first. That is one wave, not N separate BFS runs."),
        p("Kahn is a kitchen. A recipe (node) can ship when every ingredient (incoming edge) has arrived. Those ready recipes sit in a queue of indegree 0. If you finish and some recipes never shipped, the leftover edges form a cycle."),
        p("Union-Find is a name-tag. find(x) asks “who is the representative of x’s group?” union(a, b) merges two groups. Path compression makes the next find almost O(1). If find(a) is already find(b), adding the edge a—b would close a cycle."),
        example(
            "Can you finish these courses?",
            "Course 0 needs course 1. Course 1 needs course 2. Course 2 needs nothing. Start with the course that has no prerequisites, then unlock the rest.",
            "n = 3, edges = [0←1, 1←2]   (2 → 1 → 0)",
            [
                "indegree = [1, 1, 0]. Course 2 is ready. Queue = [2].",
                "Take 2. The only neighbor is 1. indegree[1] becomes 0, so enqueue 1. Order so far: [2].",
                "Take 1. Neighbor 0 drops to indegree 0. Enqueue 0. Order: [2, 1].",
                "Take 0. Order: [2, 1, 0]. We processed 3 of 3 courses, so there is no cycle.",
            ],
            "yes, order [2, 1, 0]",
        ),
        h3("Java template"),
        snippet(
            r'''
int find(int[] p, int x) {
    while (p[x] != x) {
        p[x] = p[p[x]];              // path compression
        x = p[x];
    }
    return x;
}

// Kahn: processed < n means a cycle.
Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    if (indeg[i] == 0) q.add(i);
}
int seen = 0;
while (!q.isEmpty()) {
    int u = q.poll();
    seen++;
    for (int v : g.get(u)) {
        if (--indeg[v] == 0) q.add(v);
    }
}
boolean cycle = seen != n;

// BFS: mark at push, not at pop.
boolean[] vis = new boolean[n];
vis[s] = true;
q.add(s);
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : g.get(u)) {
        if (!vis[v]) {
            vis[v] = true;
            dist[v] = dist[u] + 1;
            q.add(v);
        }
    }
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "200. Number of Islands", "url": "https://leetcode.com/problems/number-of-islands/", "why": "Grid DFS/BFS flood. Each flood is one component."},
            {"title": "207. Course Schedule", "url": "https://leetcode.com/problems/course-schedule/", "why": "The worked example. Kahn, or 3-color DFS (gray neighbor = cycle)."},
            {"title": "127. Word Ladder", "url": "https://leetcode.com/problems/word-ladder/", "why": "Unweighted shortest path. BFS on words. Bidirectional BFS if both ends are known."},
            {"title": "547. Number of Provinces", "url": "https://leetcode.com/problems/number-of-provinces/", "why": "Union-Find. Number of components = number of roots after every union."},
        ]),
        callout(
            "Common mistakes",
            "DFS for an unweighted shortest path. Dijkstra on a 0-1 graph (use a deque). Forgetting that multiple indegree-0 nodes mean the topological order is not unique. Running N BFS calls instead of one multi-source wave.",
            "warn",
        ),
    ],
)

pages["trees"] = page(
    "Trees",
    "Either the parent already knows something the child needs (pass it down), or the child already knows something the parent needs (return it).",
    [
        callout(
            "In one sentence",
            "Top-down carries a budget: remaining sum, depth, BST bounds. Bottom-up returns a report: height, “I found p,” gain. Most tree bugs are using the wrong direction.",
        ),
        h3("What this actually means"),
        p("A path-to-leaf question is top-down. The root decides “we still need 22,” the child hears “we still need 13,” and a leaf checks whether the leftover is 0. You append to the path before you recurse and pop after — the same undo as backtracking."),
        p("Height, diameter, and “are you balanced?” are bottom-up. A leaf has height 0. A parent asks both children for their heights, then its own height is 1 + the larger child. Diameter at that node is left height + right height (in edges). You cannot compute diameter by passing depth down, because the two arms meet at this node, not at the root."),
        p("Lowest common ancestor in a plain binary tree is also bottom-up. If a node is p or q, it reports itself. If both left and right report a hit, this node is the LCA. Otherwise the non-null side bubbles up."),
        example(
            "Diameter of a tiny tree",
            "Diameter is the longest number of edges between any two nodes. It may go through the root, or it may peak at a child. Every node asks: if I am the highest point of the path, how long is left arm + right arm?",
            "      1\n     / \\\n    2   3\n   / \\\n  4   5",
            [
                "A missing child returns height 0. A leaf then returns 1 + max(0, 0) = 1. So height(4) = 1, height(5) = 1, height(3) = 1.",
                "At node 2: left = 1, right = 1. Path 4-2-5 has 2 edges. height(2) = 1 + max(1, 1) = 2.",
                "At node 1: left = 2, right = 1. Path 4-2-1-3 (or 5-2-1-3) has 3 edges. height(1) = 3.",
                "The global answer is the max of those local paths: max(2, 3) = 3.",
            ],
            "3  (path 4-2-1-3 or 5-2-1-3)",
        ),
        p("The code is short: return height, and at every node update a global answer with left + right."),
        h3("Java template"),
        snippet(
            r'''
TreeNode lca(TreeNode node, TreeNode p, TreeNode q) {
    if (node == null || node == p || node == q) return node;
    TreeNode L = lca(node.left, p, q);
    TreeNode R = lca(node.right, p, q);
    if (L != null && R != null) return node;
    return L != null ? L : R;
}

int ans = 0;
int height(TreeNode n) {
    if (n == null) return 0;
    int L = height(n.left);
    int R = height(n.right);
    ans = Math.max(ans, L + R);     // edges through n
    return 1 + Math.max(L, R);      // height passed UP
}

// Max path sum: clip negatives on the way up.
// Local answer may use both children. The value you return may use at most one.
int gain(TreeNode n) {
    if (n == null) return 0;
    int L = Math.max(0, gain(n.left));
    int R = Math.max(0, gain(n.right));
    ans = Math.max(ans, n.val + L + R);
    return n.val + Math.max(L, R);
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "104. Maximum Depth of Binary Tree", "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/", "why": "Pure bottom-up height."},
            {"title": "543. Diameter of Binary Tree", "url": "https://leetcode.com/problems/diameter-of-binary-tree/", "why": "The worked example. Return height, record left+right."},
            {"title": "236. Lowest Common Ancestor of a Binary Tree", "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", "why": "Both sides non-null → this node."},
            {"title": "102. Binary Tree Level Order Traversal", "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/", "why": "BFS. for (int i = q.size(); i > 0; i--) is one level."},
        ]),
        callout(
            "Common mistakes",
            "Computing diameter by passing depth down from the root — that misses a long path that peaks at a child. Validating a BST by only checking each node against its child, not against ancestor bounds. Forgetting to copy the path when you record a root-to-leaf answer.",
            "warn",
        ),
    ],
)

pages["mono"] = page(
    "Monotonic stack",
    "The stack only keeps candidates that can still win. A new arrival pops everyone it dominates.",
    [
        callout(
            "In one sentence",
            "When someone taller walks into the room, nobody shorter who was waiting can ever be “next greater” for a later person. Pop them, answer them, then push the new person.",
        ),
        h3("What this actually means"),
        p("“Next greater element to the right” sounds like a nested loop: for each index, scan right. A decreasing stack of indices does it in one pass. The top of the stack is the nearest previous index that is still waiting for a greater value. When today’s value is greater, it is the answer for that waiter."),
        p("Histogram area is the same idea upside down. An increasing stack of heights waits for a right wall that is shorter. When the shorter bar arrives, every popped bar just found its right wall. The new top of the stack is the left wall. Width is right - left - 1."),
        p("A deque is a stack with an expiry date. For sliding window maximum, the front is the current champion. The back is where a new value evicts anyone it dominates. Drop the front when its index slides out of the window."),
        p("Always store indices, not values. You need the width, and you need to know when a champion expires."),
        example(
            "Next greater to the right",
            "For each number, what is the first number strictly to its right that is bigger? If none, say -1.",
            "a = [2, 1, 2, 4, 3]",
            [
                "i=0, value 2. Stack is empty. Push 0. Stack: [0].",
                "i=1, value 1. 1 is not greater than 2, so 2 is still waiting. Push 1. Stack: [0, 1].",
                "i=2, value 2. 2 is greater than 1, so answer[1] = 2. Pop 1. 2 is not greater than the earlier 2. Push 2. Stack: [0, 2].",
                "i=3, value 4. 4 > 2, so answer[2] = 4, pop. 4 > 2, so answer[0] = 4, pop. Push 3. Stack: [3].",
                "i=4, value 3. 3 is not greater than 4. Push 4. Stack: [3, 4].",
                "Drain the leftovers: they never found a greater, so answer[3] = -1, answer[4] = -1.",
            ],
            "[4, 2, 4, -1, -1]",
        ),
        h3("Java template"),
        snippet(
            r'''
// Next greater to the right. Stack holds indices, decreasing values.
int[] nge = new int[n];
Arrays.fill(nge, -1);
Deque<Integer> st = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && a[st.peek()] < a[i]) {
        nge[st.pop()] = a[i];
    }
    st.push(i);
}

// Histogram: increasing stack + a sentinel height 0 at the end.
// When you pop, left wall is the new top (or -1), right wall is i.
// width = i - left - 1.

// Window max: decreasing deque of indices.
Deque<Integer> dq = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
    while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    dq.addLast(i);
    if (i >= k - 1) ans.add(a[dq.peekFirst()]);
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "739. Daily Temperatures", "url": "https://leetcode.com/problems/daily-temperatures/", "why": "Next greater, but store the wait in days (i - popped), not the value."},
            {"title": "84. Largest Rectangle in Histogram", "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/", "why": "Increasing stack plus a sentinel 0 so the last bars get a right wall."},
            {"title": "239. Sliding Window Maximum", "url": "https://leetcode.com/problems/sliding-window-maximum/", "why": "Decreasing deque. Do not reach for a heap."},
            {"title": "20. Valid Parentheses", "url": "https://leetcode.com/problems/valid-parentheses/", "why": "A plain stack of pending openers. Not monotonic, still drill it."},
        ]),
        callout(
            "Common mistakes",
            "Storing values instead of indices. Forgetting the sentinel at the end of a histogram, so the last bars never pop. Using < when you needed <= (window max: a later equal expires later, so it should evict the earlier equal).",
            "warn",
        ),
    ],
)

pages["intervals"] = page(
    "Intervals",
    "After you sort, time only moves forward. One running value is enough.",
    [
        callout(
            "In one sentence",
            "Sort by start to merge. Sort by end to pick the most non-overlapping meetings. Turn every interval into a +1 at start and a −1 at end if you need “how many overlap right now.”",
        ),
        h3("What this actually means"),
        p("An interval is a segment on a line: a meeting, a booking, a flight. Unsorted, they are a pile of sticks. Sorted, you can walk left to right and only remember the current tail."),
        p("Merging: sort by start. If the next meeting starts before or on the current end, it is the same blob — extend the end. If it starts later, flush the current blob and start a new one."),
        p("Most meetings you can attend: sort by end. Always take the meeting that frees the room earliest. That is the classic greedy proof. Sorting by start is wrong here — a long early meeting blocks many short ones."),
        p("Meeting rooms / max overlap: do not nest loops. Turn each meeting into two events. Sweep left to right. A start adds a room, an end frees one. If two events share a time, process the end first so a meeting that stops at 10 does not collide with one that starts at 10."),
        example(
            "Merge overlapping meetings",
            "Three meetings sit on a calendar. The first two overlap, the third does not.",
            "intervals = [[1, 3], [2, 6], [8, 10]]   (already sorted by start)",
            [
                "Start with cur = [1, 3].",
                "[2, 6] starts at 2, which is ≤ 3, so they overlap. New end is max(3, 6) = 6. cur = [1, 6].",
                "[8, 10] starts at 8, which is after 6. Flush [1, 6] and start a new cur = [8, 10].",
            ],
            "[[1, 6], [8, 10]]",
        ),
        h3("Java template"),
        snippet(
            r'''
Arrays.sort(a, (x, y) -> x[0] - y[0]);   // merge: sort by start
List<int[]> out = new ArrayList<>();
int[] cur = a[0];
for (int i = 1; i < a.length; i++) {
    if (a[i][0] <= cur[1]) {
        cur[1] = Math.max(cur[1], a[i][1]);
    } else {
        out.add(cur);
        cur = a[i];
    }
}
out.add(cur);

// Min rooms: ends before starts on a tie, because -1 < +1.
List<int[]> ev = new ArrayList<>();
for (int[] iv : intervals) {
    ev.add(new int[]{iv[0], +1});
    ev.add(new int[]{iv[1], -1});
}
ev.sort((p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);

// Max non-overlap: sort by END, take if start >= lastEnd.
Arrays.sort(a, (x, y) -> x[1] - y[1]);
'''
        ),
        h3("Practice"),
        problems([
            {"title": "56. Merge Intervals", "url": "https://leetcode.com/problems/merge-intervals/", "why": "The worked example. Sort start, extend or flush."},
            {"title": "57. Insert Interval", "url": "https://leetcode.com/problems/insert-interval/", "why": "Three phases: strictly before, overlapping (merge), strictly after."},
            {"title": "253. Meeting Rooms II", "url": "https://leetcode.com/problems/meeting-rooms-ii/", "why": "Sweep. Process −1 before +1 at the same time."},
            {"title": "435. Non-overlapping Intervals", "url": "https://leetcode.com/problems/non-overlapping-intervals/", "why": "Min removals = n − (max you can keep). Sort by end."},
        ]),
        callout(
            "Common mistakes",
            "Sorting by start when the goal is “maximum number of non-overlapping.” Forgetting to process ends before starts at a tied time. Using < vs <= without deciding whether touching intervals [1,2][2,3] should merge.",
            "warn",
        ),
    ],
)

pages["bits"] = page(
    "Bit tricks",
    "XOR cancels a pair. n & (n - 1) deletes the lowest 1. A 32-bit int is a set of at most 32 items.",
    [
        callout(
            "In one sentence",
            "Think of bits as toggles and as a tiny HashSet. XOR is “add, and if it was already there, take it back out.”",
        ),
        h3("What this actually means"),
        p("XOR is its own undo. x ^ x = 0 and x ^ 0 = x. If every number in an array appears twice except one, XOR the whole array. The pairs become 0 and the lonely number remains."),
        p("n - 1 flips every bit through the lowest 1, inclusive. AND that with n and that lowest 1 disappears. Looping that counts the bits (Kernighan). If n > 0 and n & (n - 1) == 0, n was a power of two — exactly one bit was on."),
        p("In two’s complement, -n is “flip every bit, then add 1.” So n & -n keeps only the lowest 1, as a mask. That is how you peel bits off one at a time, and how Fenwick trees jump."),
        example(
            "The number that appears once",
            "Every value appears twice except 4. XOR does not care about order.",
            "nums = [4, 1, 2, 1, 2]",
            [
                "Start t = 0.",
                "t = 0 ^ 4 = 4.",
                "t = 4 ^ 1 = 5  (binary 101).",
                "t = 5 ^ 2 = 7  (binary 111).",
                "t = 7 ^ 1 = 6  (binary 110). The earlier 1 cancelled.",
                "t = 6 ^ 2 = 4  (binary 100). The earlier 2 cancelled. 4 is left.",
            ],
            "4",
        ),
        h3("Java template"),
        snippet(
            r'''
// Single number: pairs cancel.
int t = 0;
for (int x : nums) t ^= x;
return t;

// Popcount — delete the lowest 1 each time.
int c = 0;
while (n != 0) {
    n &= n - 1;
    c++;
}

int low = n & -n;            // isolate lowest 1   0b10110 → 0b00010
int rest = n & (n - 1);      // strip lowest 1     0b10110 → 0b10100
boolean powerOfTwo = n > 0 && (n & (n - 1)) == 0;

// Two uniques in a sea of pairs: XOR all → t. Split the array by t & -t.
int bit = t & -t;
int x = 0, y = 0;
for (int v : nums) {
    if ((v & bit) != 0) x ^= v;
    else y ^= v;
}

// Java: use >>> for a logical right shift on bit masks.
'''
        ),
        h3("Practice"),
        problems([
            {"title": "136. Single Number", "url": "https://leetcode.com/problems/single-number/", "why": "The worked example. XOR the array."},
            {"title": "191. Number of 1 Bits", "url": "https://leetcode.com/problems/number-of-1-bits/", "why": "n &= n - 1 until n is 0."},
            {"title": "268. Missing Number", "url": "https://leetcode.com/problems/missing-number/", "why": "XOR every index with every value. The leftover is the missing index."},
            {"title": "260. Single Number III", "url": "https://leetcode.com/problems/single-number-iii/", "why": "Two uniques. Split by the lowest bit where they differ."},
        ]),
        callout(
            "Common mistakes",
            "Using >> on a mask in Java, which sign-extends. Prefer >>>. n & -n on Integer.MIN_VALUE is a trap — interviews stay non-negative unless they are asking “sum two ints without +.” Do not bit-DP a knapsack with n = 100.",
            "warn",
        ),
    ],
)

pages["trie"] = page(
    "Trie",
    "A tree where each edge is one character. A path from the root is a prefix. A flag on a node marks a complete word.",
    [
        callout(
            "In one sentence",
            "app and apple share the nodes a-p-p. The extra e hangs off the second p, and both the second p and the e can be word endings.",
        ),
        h3("What this actually means"),
        p("A HashSet can tell you whether “apple” is in the dictionary. It cannot cheaply tell you every word that starts with “app,” and it cannot prune a board search when the prefix “xyz” matches nothing. A trie can."),
        p("Each node has a map (or an array of 26) to its children, plus a boolean end. insert walks one node per character, creating children as needed, and sets end on the last node. search is the same walk and then requires end. startsWith is the same walk without that check."),
        p("Word Search II walks the board and the trie together. If the next cell’s letter is not a child of the current trie node, that branch is dead. After you find a word you can delete it from the trie so a later path does not rediscover it."),
        p("An XOR trie is the same tree with alphabet {0, 1} and 32 levels, high bit first. To maximize XOR you always try the opposite bit if that child exists. It is a real Hard, and it is fine to park it."),
        example(
            "Insert “app” and “apple,” then search",
            "Two words share a prefix. The trie does not store either string twice.",
            "insert(\"app\"); insert(\"apple\");",
            [
                "insert app: root —a→ n1 —p→ n2 —p→ n3. Mark n3.end = true.",
                "insert apple: walk a, p, p (already there), then —e→ n4. Mark n4.end = true. n3.end stays true, so “app” is still a word.",
                "search(\"app\") walks a → p → p, lands on n3, and sees end. True.",
                "search(\"appl\") walks a → p → p, then looks for l. There is no l — the next letter we stored is e. False.",
                "startsWith(\"app\") walks to n3 and does not care about end. True.",
            ],
            "search(\"app\") = true, search(\"apple\") = true, search(\"appl\") = false",
        ),
        h3("Java template"),
        snippet(
            r'''
class Node {
    Map<Character, Node> next = new HashMap<>();
    boolean end;
}

void insert(Node root, String w) {
    Node n = root;
    for (int i = 0; i < w.length(); i++) {
        n = n.next.computeIfAbsent(w.charAt(i), c -> new Node());
    }
    n.end = true;
}

boolean search(Node root, String w) {
    Node n = walk(root, w);
    return n != null && n.end;
}

boolean startsWith(Node root, String w) {
    return walk(root, w) != null;
}

Node walk(Node n, String w) {
    for (int i = 0; i < w.length(); i++) {
        n = n.next.get(w.charAt(i));
        if (n == null) return null;
    }
    return n;
}
'''
        ),
        h3("Practice"),
        problems([
            {"title": "208. Implement Trie (Prefix Tree)", "url": "https://leetcode.com/problems/implement-trie-prefix-tree/", "why": "The template above."},
            {"title": "211. Design Add and Search Words Data Structure", "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/", "why": "‘.’ is a wildcard. DFS the 26 children at that step."},
            {"title": "212. Word Search II", "url": "https://leetcode.com/problems/word-search-ii/", "why": "Board DFS plus trie prune. Mark the cell visited on the board, not in the trie."},
            {"title": "421. Maximum XOR of Two Numbers in an Array", "url": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", "why": "XOR trie. Park this unless your loop asks Google/Meta Hards."},
        ]),
        callout(
            "Common mistakes",
            "Using a HashSet when the problem is exact match only — a trie is extra machinery. Forgetting to mark end, so “app” is invisible after you insert “apple.” Marking visited inside the trie during a board search, which poisons other paths.",
            "warn",
        ),
    ],
)

out = Path(__file__).with_name("content.js")
payload = {"nav": nav, "pages": pages}
out.write_text("const CONTENT = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"wrote {out} ({out.stat().st_size} bytes)")
