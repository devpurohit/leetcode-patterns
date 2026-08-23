const CONTENT = {
  "nav": [
    {
      "id": "dispatch",
      "label": "Dispatcher",
      "roi": "must",
      "blurb": "Constraint → pattern"
    },
    {
      "id": "backtrack",
      "label": "Backtracking",
      "roi": "must",
      "blurb": "i vs i+1 vs 0"
    },
    {
      "id": "pointers",
      "label": "Two pointers",
      "roi": "must",
      "blurb": "Ends, Floyd, window"
    },
    {
      "id": "bsearch",
      "label": "Binary search",
      "roi": "must",
      "blurb": "lo<hi vs lo<=hi"
    },
    {
      "id": "prefix",
      "label": "Prefix / diff",
      "roi": "must",
      "blurb": "Subarray sum = k"
    },
    {
      "id": "heaps",
      "label": "Heaps / Top-K",
      "roi": "must",
      "blurb": "Size-K boundary"
    },
    {
      "id": "ll",
      "label": "Linked lists",
      "roi": "must",
      "blurb": "Dummy + reverse"
    },
    {
      "id": "mono",
      "label": "Mono stack/deque",
      "roi": "high",
      "blurb": "NGE, histogram, window max"
    },
    {
      "id": "dp",
      "label": "DP transitions",
      "roi": "must",
      "blurb": "0/1 vs unbounded"
    },
    {
      "id": "graphs",
      "label": "Graphs",
      "roi": "must",
      "blurb": "BFS, Kahn, Union-Find"
    },
    {
      "id": "trees",
      "label": "Trees",
      "roi": "must",
      "blurb": "Top-down vs bottom-up"
    },
    {
      "id": "intervals",
      "label": "Intervals",
      "roi": "high",
      "blurb": "Start vs end sort"
    },
    {
      "id": "bits",
      "label": "Bit tricks",
      "roi": "high",
      "blurb": "XOR, n&(n-1), n&-n"
    },
    {
      "id": "trie",
      "label": "Trie",
      "roi": "high",
      "blurb": "Prefix; XOR trie parked"
    }
  ],
  "pages": {
    "dispatch": {
      "blocks": [
        {
          "type": "h2",
          "text": "Constraint → pattern"
        },
        {
          "type": "p",
          "text": "Interviews are not “do I remember the API.” They are “which invariant am I allowed to maintain.” Read the constraint first, lock the pattern, then write the loop so the invariant cannot break.",
          "tone": "body"
        },
        {
          "type": "table",
          "headers": [
            "You see",
            "Pattern",
            "First mechanical move"
          ],
          "rows": [
            [
              "n ≤ 15–20, all configs / unique paths",
              "Backtrack (or bitmask DP if scoring)",
              "Decide start vs 0 before coding"
            ],
            [
              "Sorted array + pair / triple / container",
              "Opposite two pointers",
              "while L < R; move the side that can improve"
            ],
            [
              "Longest / shortest subarray with a constraint",
              "Sliding window",
              "Expand R always; shrink L on broken invariant"
            ],
            [
              "Subarray sum equals K / range sum / +1 on a range",
              "Prefix + hashmap / difference array",
              "p[0]=0; query map before inserting p"
            ],
            [
              "O(log n), min-of-max, max-of-min, capacity",
              "Binary search on answer",
              "Write can(x) monotonic; first True template"
            ],
            [
              "Kth / Top-K / merge K lists / running median",
              "Heap of size K (two heaps for median)",
              "Min-heap of K for K largest"
            ],
            [
              "Linked list in-place, cycle, palindrome, k-group",
              "Dummy + reverse + Floyd",
              "Dummy head on every mutate"
            ],
            [
              "Next greater / wait days / histogram / window max",
              "Mono stack (indices) / deque",
              "Store indices; drain with sentinel"
            ],
            [
              "#ways / min cost with reuse rules",
              "DP 0/1 vs unbounded",
              "Inner loop direction is the reuse rule"
            ],
            [
              "Islands / rooms / word ladder / shortest unweighted",
              "BFS (multi-source if many starts)",
              "Queue + dist; never DFS for shortest"
            ],
            [
              "Prerequisites / alien order / cycle in directed",
              "Kahn indegree (or 3-color DFS)",
              "processed < n ⇒ cycle"
            ],
            [
              "Dynamic connectivity / redundant edge / accounts",
              "Union-Find",
              "find with compression; union by rank"
            ],
            [
              "Overlapping meetings / merge ranges / insert",
              "Sort + sweep or merge",
              "Merge: sort start. Max non-overlap: sort end"
            ],
            [
              "Prefix search / Word Search II / autocomplete",
              "Trie + DFS prune",
              "Delete dead word nodes while backtracking"
            ],
            [
              "Pairs cancel / single unique / missing number",
              "XOR",
              "a^a=0; a^0=a"
            ]
          ]
        },
        {
          "type": "grid",
          "cols": [
            {
              "title": "Added (high ROI)",
              "paras": [
                "Heaps/Top-K, linked-list dummy+reverse, and prefix/difference arrays are asked as often as classic backtracking. Skipping them is how otherwise-strong candidates fail Easy/Medium warmups.",
                "Also drill a plain stack (valid parentheses, decode string, basic calculator, asteroid collision). It is not monotonic — LIFO of pending work — and it shows up constantly."
              ]
            },
            {
              "title": "Parked (situational)",
              "paras": [
                "XOR trie: rare outside a Google/Meta hard. Know 8 lines, do not grind. Bitmask DP: only when n ≤ 16–20 and state is a subset. Interval DP: burst-balloons / matrix-chain class — know the length-loop, not 20 variants.",
                "Fenwick/segment tree and KMP: skip unless the problem is explicitly a range-query or string-match implementation."
              ]
            }
          ]
        },
        {
          "type": "callout",
          "title": "Java landmines (same invariants)",
          "text": "mid = lo + (hi - lo) / 2 never (lo + hi) / 2. Copy the path with new ArrayList(path) not path itself. Backtrack with path.remove(path.size() - 1). Heap of pairs needs a Comparator; do not rely on int overflow in scores. For sliding windows, r - l + 1 is the closed length."
        },
        {
          "type": "h3",
          "text": "4-week drill order (Tier-1)"
        },
        {
          "type": "p",
          "text": "Week 1: window + prefix + opposite pointers + linked list reverse. Week 2: binary search on answer + heap Top-K + merge K + LRU. Week 3: tree diameter/LCA + BFS/UF/Kahn + backtracking four knobs. Week 4: DP 0/1 vs unbounded + grid + LIS + mono stack histogram + intervals. Touch bitmask / interval DP / XOR trie only if your target loop is Google/Meta hard.",
          "tone": "muted"
        }
      ]
    },
    "backtrack": {
      "blocks": [
        {
          "type": "h2",
          "text": "Backtracking"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "A decision tree over indices. There are only two knobs that change the family: (1) where the for-loop starts — remaining suffix vs whole array; (2) what you pass into the recursive call — i, i+1, or 0. Duplicates are a third knob: force identical values into a canonical order so two twins cannot swap places."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Family",
            "Iterate",
            "Recurse",
            "Record",
            "Duplicate skip (sort first)"
          ],
          "rows": [
            [
              "Subsets (include/exclude)",
              "index i only",
              "always i+1",
              "leaf i==n, or every node",
              "easier: use combo form below"
            ],
            [
              "Combinations / subsets for-loop",
              "for i in start..n-1",
              "i+1 (consume index)",
              "size==k, or every call for all subsets",
              "if i>start and a[i]==a[i-1]: continue"
            ],
            [
              "Combinations with reuse (coins)",
              "for i in start..n-1",
              "i (same index allowed again)",
              "target==0",
              "same as combo; still i>start"
            ],
            [
              "Permutations",
              "for i in 0..n-1",
              "0 + used[i]=true",
              "len(path)==n",
              "if used[i]: skip; if i>0 and a[i]==a[i-1] and not used[i-1]: skip"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Physical meaning of the duplicate perm rule: among equal values, you may pick the k-th twin only if twins 1..k-1 are already on this path. That collapses “swap two identicals” into one branch. The combo rule is simpler: at the same depth, do not start a new branch with a value you already started.",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "i vs i+1 vs 0: i+1 = this index is spent (combinations). i = this index may be spent again (unbounded). 0 + used = order matters, every unused index is a child (permutations). Passing 0 without used regenerates permutations of a multiset as if they were combinations — the usual off-by-one that produces duplicates or missing orders.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "def dfs_combo(start):                 # order does NOT matter\n    res.append(path[:])               # omit if you only want size k\n    for i in range(start, n):\n        if i > start and a[i] == a[i-1]:\n            continue                  # same depth, same value\n        path.append(a[i])\n        dfs_combo(i + 1)              # i+1: consume; i: reuse\n        path.pop()\n\ndef dfs_perm():                       # order matters\n    if len(path) == n:\n        res.append(path[:]); return\n    for i in range(n):                # always from 0\n        if used[i]:\n            continue\n        if i > 0 and a[i] == a[i-1] and not used[i-1]:\n            continue                  # twin only after previous twin is used\n        used[i] = True\n        path.append(a[i]); dfs_perm(); path.pop()\n        used[i] = False\n\n# size-k prune: if len(path) + (n - i) < k: return\n# include/exclude form is the same tree as combo with record-every-node"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Return all”, “unique combinations”, n ≤ 20 (2^n) or n ≤ 8–10 (n!), board-path search (Word Search), generate parentheses, restore IP, palindrome partition, N-queens. If they want a count/min not the list, it is probably DP — same tree, cache the suffix.",
          "tone": "muted"
        }
      ]
    },
    "pointers": {
      "blocks": [
        {
          "type": "h2",
          "text": "Two pointers"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "One pointer explores, the other is the cheapest repair. Opposite ends: the array is ordered, so moving L discards a too-small partner, moving R discards a too-large one. Fast/slow: the same list, two speeds — meeting point / midpoint / write-head. Window [L, R]: R only grows; L only grows; the window is the unique maximal (or minimal) segment ending at R that still satisfies the invariant."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Flavor",
            "Loop",
            "Move rule",
            "Fatal bug"
          ],
          "rows": [
            [
              "Opposite ends (2-sum, water, rain)",
              "while L < R  (never ≤ — that self-pairs)",
              "sum<small: L++. sum>target: R--. After a hit: L++; R--; skip dups with inner while",
              "Using ≤, or moving both blindly without a reason"
            ],
            [
              "Fast / slow (cycle, mid, palindrome)",
              "while fast and fast.next",
              "slow+=1, fast+=2. Cycle start: one pointer to head, then step together",
              "Off-by-one on even length: decide first vs second mid before writing"
            ],
            [
              "In-place write (remove/partition)",
              "for R in 0..n-1",
              "if keep: a[L]=a[R]; L++. L is the next write slot",
              "Returning L vs L+1. L is the new length"
            ],
            [
              "Max window (longest valid)",
              "for R; while invalid: L++",
              "Update AFTER the window is valid again. ans = max(ans, R-L+1)",
              "Updating before shrink — you score an invalid window"
            ],
            [
              "Min window (shortest valid)",
              "for R; while valid: update; L++",
              "Update INSIDE the valid shrink. Keep shrinking to tighten",
              "Updating after the while — you already made it invalid"
            ],
            [
              "Fixed size K",
              "add a[R]; if R-L+1 > K: remove a[L]; L++",
              "Score only when R-L+1 == K",
              "Scoring every R including warmup of first K-1"
            ],
            [
              "Exactly K (distinct / ones / …)",
              "atMost(K) - atMost(K-1)",
              "Do not glue the window to exactly K in one pass unless the metric is trivial",
              "Mixing max-window update with an exact constraint"
            ],
            [
              "3-way (Dutch flag)",
              "mid walks 0..hi",
              "0: swap lo++/mid++. 2: swap hi--, do not mid++. 1: mid++",
              "Incrementing mid after swapping a 2 — the new value is unexamined"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Rain water from ends: the side with the smaller running max is the bottleneck. Advance that side and add maxSide - h[i]. You never need a stack for this problem in an interview.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# longest valid — repair first, then score\nl = 0\nfor r, x in enumerate(a):\n    add(x)\n    while invalid():\n        remove(a[l]); l += 1\n    ans = max(ans, r - l + 1)\n\n# shortest valid — score then tighten\nl = 0\nfor r, x in enumerate(a):\n    add(x)\n    while valid():\n        ans = min(ans, r - l + 1)\n        remove(a[l]); l += 1\n\n# opposite 2-sum on a sorted array\nwhile l < r:\n    s = a[l] + a[r]\n    if s == t:\n        ...; l += 1; r -= 1\n        while l < r and a[l] == a[l-1]: l += 1\n        while l < r and a[r] == a[r+1]: r -= 1\n    elif s < t: l += 1\n    else: r -= 1"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Sorted (or sort is allowed) + pair/triple. Palindrome. Container / trapping rain. “Longest substring with at most K distinct.” Minimum window covering t. Linked-list cycle / middle / palindrome. In-place compact. Colors / partition. If the constraint is on a subsequence (not subarray), a window is the wrong tool — go DP or two pointers on a different structure.",
          "tone": "muted"
        }
      ]
    },
    "bsearch": {
      "blocks": [
        {
          "type": "h2",
          "text": "Binary search"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "You shrink a range that is guaranteed to contain the answer, using a monotonic predicate P. The loop does not “find the index.” It discards the half where the answer cannot live. Exact match is a special case of “first index where a[i] ≥ target.” Search-on-answer is the same template with P(x) = canWeAchieve(x)."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Template",
            "Loop + mid",
            "Discard",
            "Return"
          ],
          "rows": [
            [
              "Closed exact [lo, hi]",
              "while lo <= hi; mid = lo+(hi-lo)//2",
              "a[mid]<t → lo=mid+1. a[mid]>t → hi=mid-1. equal → return mid",
              "Not found: lo is the insertion point (bisect_left)"
            ],
            [
              "First True / lower bound, half-open [lo, hi)",
              "while lo < hi  (they meet, never cross)",
              "P(mid) True → hi=mid (keep mid). False → lo=mid+1",
              "lo. If lo==n, no True exists"
            ],
            [
              "Last True / upper bound",
              "while lo < hi; still floor mid",
              "P(mid) True → lo=mid+1 (throw mid away as “maybe more”). False → hi=mid",
              "lo-1 is the last True"
            ],
            [
              "Need lo = mid (last True, closed)",
              "MUST bias mid UP: mid = lo+(hi-lo+1)//2",
              "P(mid) True → lo=mid. False → hi=mid-1",
              "Floor mid + lo=mid infinite-loops when lo+1==hi"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Never mix templates. while lo ≤ hi belongs with hi=mid-1 / lo=mid+1 (both sides discard mid). while lo < hi belongs with hi=mid (one side keeps mid). Mixing “≤” with “hi=mid” can also loop or skip.",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "Search on answer: lo = min feasible candidate, hi = max candidate + 1 (exclusive). Minimize: first True. Maximize: last True. Proof obligation: if P(x) then P(x+1) (or the reverse). If P is not monotonic, binary search is wrong even if it “looks log n.”",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "Rotated sorted: exactly one half is sorted (unless duplicates). If target is inside the sorted half, discard the other; else discard the sorted half. Duplicates a[lo]==a[mid]==a[hi]: lo++ (or hi--) — you cannot tell which half is sorted.",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "Peak / bitonic: if a[mid] < a[mid+1], a peak lives to the right (lo=mid+1); else hi=mid. This is still first-True on “is the slope falling.”",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# minimize x such that can(x) is True     [lo, hi) on the ANSWER space\nlo, hi = min_x, max_x + 1\nwhile lo < hi:\n    mid = lo + (hi - lo) // 2          # Java: lo + (hi - lo) / 2\n    if can(mid): hi = mid              # feasible → try smaller\n    else: lo = mid + 1\nreturn lo                              # first feasible\n\n# lower_bound on a sorted array (first i with a[i] >= t)\nlo, hi = 0, n\nwhile lo < hi:\n    mid = lo + (hi - lo) // 2\n    if a[mid] >= t: hi = mid\n    else: lo = mid + 1\n# lo == n → all smaller; a[lo] == t may still fail (first ≥)\n\n# last True without infinite loop\nwhile lo < hi:\n    mid = lo + (hi - lo + 1) // 2      # bias UP because lo = mid\n    if can(mid): lo = mid\n    else: hi = mid - 1"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Sorted array, first/last occurrence, insertion index. Explicit O(log n). “Minimum speed / capacity / days to finish,” “split array largest sum,” “koko bananas,” “magnetic force max min distance,” “find peak,” rotated search. If you can write a boolean can(x) that becomes true and stays true, you are done — do not DP it.",
          "tone": "muted"
        }
      ]
    },
    "mono": {
      "blocks": [
        {
          "type": "h2",
          "text": "Monotonic stack and deque"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "Keep only candidates that can still win. A decreasing stack of indices (top = largest) answers “next greater to the right” because anything smaller than the new arrival can never be anyone’s next greater after this index. An increasing stack answers next smaller and histogram area. A deque is the same idea plus expiry: the front is the window champion, the back is where a new value evicts the dominated."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Problem",
            "What you store",
            "Pop while",
            "After pop"
          ],
          "rows": [
            [
              "Next Greater (right)",
              "indices, decreasing values",
              "a[stack[-1]] < a[i]",
              "nge[popped] = a[i]; then push i. Left-NGE: iterate i backward"
            ],
            [
              "Largest rectangle in histogram",
              "indices, strictly increasing heights",
              "h[stack[-1]] > h[i]  (new bar is a right wall)",
              "height = h[popped]; left = new top or -1; width = i-left-1"
            ],
            [
              "Trapping rain (stack form)",
              "indices, increasing heights",
              "h[stack[-1]] < h[i]",
              "bounded by left (new top) and i; water = min(walls)-bottom times width"
            ],
            [
              "Sliding window max",
              "deque of indices, decreasing values",
              "back: a[dq[-1]] <= a[i] (i dominates). front: dq[0] <= i-k (expired)",
              "push i; if i >= k-1: ans = a[dq[0]]"
            ],
            [
              "Plain stack (not monotonic)",
              "pending tokens / frames",
              "match a closer, or apply an operator",
              "parentheses, decode string, calculator, asteroid collision"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Always store indices, not values — you need width and you need to know expiry. Always push i after the while. Always drain leftovers with a sentinel (height 0, or index n) so the last bars get a right wall. Strict vs non-strict: use <= when equals cannot be a champion (window max, so a later equal is better because it expires later).",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# histogram — increasing stack + sentinel\nh.append(0)\nst = []\nfor i, x in enumerate(h):\n    while st and h[st[-1]] > x:\n        height = h[st.pop()]\n        left = st[-1] if st else -1\n        ans = max(ans, height * (i - left - 1))\n    st.append(i)\n\n# window max — decreasing deque of indices\ndq = collections.deque()\nfor i, x in enumerate(a):\n    while dq and a[dq[-1]] <= x:\n        dq.pop()\n    while dq and dq[0] <= i - k:\n        dq.popleft()\n    dq.append(i)\n    if i >= k - 1:\n        ans.append(a[dq[0]])"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Next greater/smaller,” daily temperatures, stock span, largest rectangle, maximal rectangle in binary matrix (histogram per row). Sliding window maximum/minimum. Shortest subarray with sum ≥ K (monotonic deque on prefix sums). If they ask window max and you reach for a heap, you will fight lazy deletes — deque is the invariant they want.",
          "tone": "muted"
        }
      ]
    },
    "dp": {
      "blocks": [
        {
          "type": "h2",
          "text": "DP transitions"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "DP is a DAG of states. The only thing that changes between families is which previous states are legal parents. 0/1 knapsack: an item is a vertex you may use at most once — iterate capacity downward so you read yesterday’s row. Unbounded: the item is a vertex you may loop through — iterate capacity upward so you read today’s writes. Interval: solve shorter segments first. Grid: only from above/left. Bitmask: the subset is the visited set."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Family",
            "State",
            "Loop order (the bug)",
            "Reuse meaning"
          ],
          "rows": [
            [
              "0/1 knapsack / subset sum / house robber II",
              "dp[cap] or dp[i][cap]",
              "for item: for cap from W down to w",
              "Descending: cannot reuse this item in the same pass"
            ],
            [
              "Unbounded knapsack / coin change amount",
              "dp[cap]",
              "for item: for cap from w to W",
              "Ascending: can reuse this item"
            ],
            [
              "#ways combinations (order-irrelevant)",
              "dp[amount]",
              "outer coins, inner amount",
              "Each coin type considered once — {1,2} not counted as {2,1}"
            ],
            [
              "#ways permutations (order-relevant)",
              "dp[amount]",
              "outer amount, inner coins",
              "Each ordering is a different path — climb stairs, concat words"
            ],
            [
              "Grid / unique paths / min path",
              "dp[r][c] from up/left",
              "rows then cols; walls block",
              "In-place if you only need previous cell(s)"
            ],
            [
              "LIS / max subsequence with order",
              "dp[i] = 1 + max dp[j] for j<i if a[j]<a[i]",
              "O(n²) nested; or patience + tails binary search O(n log n)",
              "Subsequence ≠ subarray. Window is wrong"
            ],
            [
              "String 2D (LCS, edit, palindrome)",
              "dp[i][j] prefixes or inclusive bounds",
              "i, j increasing; equal → diagonal+1 else min/max of skip",
              "Index off-by-one: dp[n+1][m+1] with empty prefix = 0"
            ],
            [
              "Interval (burst balloons, matrix chain)",
              "dp[i][j] on open/closed segment",
              "for length, then i, j=i+len-1, then k in (i,j)",
              "Must finish all shorter lengths before longer"
            ],
            [
              "Bitmask (n ≤ 16–20)",
              "dp[mask][i] = best visiting set mask, at i",
              "for mask, for u in mask, for v not in mask",
              "TSP / assignment / shortest superstring. Situational ROI"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Rolling array is optional. Getting the parent set right is not. If two items cannot both be taken, they share a 0/1 dimension. If time/index only moves forward, a 1D dp[i] ending at i is enough. If you need “used a subset of special nodes,” that is a mask.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# 0/1 vs unbounded — THE inner-loop direction\nfor w, v in items:                       # 0/1\n    for cap in range(W, w - 1, -1):\n        dp[cap] = max(dp[cap], dp[cap - w] + v)\n\nfor w, v in items:                       # unbounded\n    for cap in range(w, W + 1):\n        dp[cap] = max(dp[cap], dp[cap - w] + v)\n\n# interval — length first\nfor length in range(2, n + 1):\n    for i in range(0, n - length + 1):\n        j = i + length - 1\n        for k in range(i, j):            # split point; bounds depend on open/closed\n            dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + cost(i, k, j))\n\n# bitmask TSP skeleton\nfor mask in range(1 << n):\n    for u in range(n):\n        if not mask & (1 << u): continue\n        for v in range(n):\n            if mask & (1 << v): continue\n            nxt = mask | (1 << v)\n            dp[nxt][v] = min(dp[nxt][v], dp[mask][u] + dist[u][v])"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Number of ways / minimum cost / can you reach.” Overlapping subproblems visible after you draw the recursion tree. n × states ≲ 10^7. House robber / stocks / decode = 1D rolling. Coins with limited vs unlimited copies = 0/1 vs unbounded. Burst balloons / palindrome partition min cuts = interval. n ≤ 16 jobs/cities = bitmask. If they want the actual list of configurations, it is backtracking; if they want a count, memoize the same tree.",
          "tone": "muted"
        }
      ]
    },
    "graphs": {
      "blocks": [
        {
          "type": "h2",
          "text": "Graphs"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "BFS is a wavefront: first time you touch a node is the shortest unweighted path. DFS is a stack of choices (path / coloring / components). Kahn is a production line: a node ships when all ingredients (indegree) have arrived. Union-Find is “these two names are already the same person?” with path compression so the question is O(almost 1)."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Tool",
            "When",
            "Invariant / move",
            "Stop / fail"
          ],
          "rows": [
            [
              "BFS (queue + dist)",
              "Unweighted shortest, levels, word ladder",
              "Push neighbors with dist+1 only if unseen. Mark visited at PUSH (not pop) to keep the queue small",
              "Empty queue. Bidirectional BFS when both ends known"
            ],
            [
              "Multi-source BFS",
              "Rotting oranges, walls and gates, pacific-atlantic reverse",
              "Enqueue ALL sources at dist 0 first — one wave, not N BFS runs",
              "Last dist is the answer; leftover fresh ⇒ impossible"
            ],
            [
              "0-1 BFS",
              "Edges weight 0 or 1",
              "Deque: weight 0 to front, 1 to back",
              "Do not Dijkstra a 0-1 graph"
            ],
            [
              "DFS 3-color (directed cycle)",
              "Course schedule DFS flavor",
              "0 white, 1 gray (on stack), 2 black. Gray neighbor = back edge = cycle",
              "Returning a gray node as “safe” is the classic bug"
            ],
            [
              "Kahn topo",
              "Prerequisites, alien dictionary, unique order?",
              "Queue indegree 0; dequeue u, decrement neighbors, enqueue newly 0",
              "len(order) != n ⇒ cycle. Multiple 0-indegree ⇒ order not unique"
            ],
            [
              "Union-Find",
              "Undirected connectivity, redundant connection, accounts merge",
              "find with compression; union by rank/size. Same find ⇒ already connected (cycle if you still union)",
              "Number of components = count of roots after all unions"
            ],
            [
              "Dijkstra",
              "Non-negative weighted shortest",
              "Min-heap (dist, node). Skip stale dist[u] != popped dist",
              "Never decrease-key; push a new pair. Negative weights ⇒ Bellman-Ford"
            ],
            [
              "Grid as graph",
              "Islands, unique paths with obstacles, shortest maze",
              "4-dir; mark visited in-place. Implicit edges, no adj list",
              "DFS flood for components; BFS for shortest steps"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "def find(x):\n    while p[x] != x:\n        p[x] = p[p[x]]                # path compression\n        x = p[x]\n    return x\n\n# Kahn — processed < n means a cycle\nq = deque(i for i in range(n) if indeg[i] == 0)\norder = []\nwhile q:\n    u = q.popleft(); order.append(u)\n    for v in g[u]:\n        indeg[v] -= 1\n        if indeg[v] == 0: q.append(v)\nif len(order) != n: raise Cycle\n\n# BFS: mark at push\nseen[s] = True\nq.append(s)\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if not seen[v]:\n            seen[v] = True\n            dist[v] = dist[u] + 1\n            q.append(v)"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Connected / number of islands / similar string groups” → DFS/BFS/UF (UF if unions arrive as pairs). “Finish all courses / order / unique reconstruction” → Kahn. “Shortest in a maze / word ladder / min keys to unlock” → BFS (state may be (pos, keys_mask) — that is still BFS on an implicit graph). “Cheapest with at most K stops” → Bellman-Ford / layered BFS, not vanilla Dijkstra. Weighted maps → Dijkstra.",
          "tone": "muted"
        }
      ]
    },
    "trees": {
      "blocks": [
        {
          "type": "h2",
          "text": "Trees"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "Top-down: the parent already knows something the child needs (remaining sum, depth, a path prefix, a BST bound). Pass it as an argument. Bottom-up: the child already knows something the parent needs (height, gain, “I found p,” size). Return it. Most tree interview bugs are using the wrong direction — e.g. trying to compute diameter by passing depth down instead of returning height up."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Pattern",
            "Direction",
            "What moves",
            "Return / global"
          ],
          "rows": [
            [
              "Path-to-leaf (root-to-leaf sum, path copy)",
              "Top-down",
              "dfs(node, remaining, path). Append before recurse, pop after",
              "Record when leaf AND remaining==0. Copy path at record time"
            ],
            [
              "Height / balanced / diameter",
              "Bottom-up",
              "L, R = height(child). height = 1+max(L,R)",
              "diameter = max(L+R) at this node (edges). Global ans"
            ],
            [
              "Max path sum (any node to any node)",
              "Bottom-up gain",
              "gain = node.val + max(0, L, R) — you pass at most one child up",
              "ans = max(ans, node.val + max(0,L) + max(0,R)) — both children allowed locally"
            ],
            [
              "LCA in a binary tree (not BST)",
              "Bottom-up signal",
              "if node is p or q: return node. L, R = recurse",
              "if L and R: node is LCA. else: L or R bubbles up. Assumes both exist"
            ],
            [
              "LCA in a BST",
              "Top-down walk",
              "both < node → left; both > node → right; else split → node",
              "O(h), no extra structures"
            ],
            [
              "Level order / views / zigzag",
              "BFS",
              "for _ in range(len(q)): pop, push children. That snapshot is the level",
              "Right view = last node in the level. Zigzag = reverse every other"
            ],
            [
              "Serialize",
              "Preorder with null markers",
              "Write val or #. Deserialize with a queue of tokens",
              "Inorder alone cannot serialize a general binary tree"
            ]
          ]
        },
        {
          "type": "p",
          "text": "BST search/insert/delete are top-down walks with a parent pointer for delete. Validate BST: pass (low, high) bounds down, not “inorder and check sorted” unless you like extra arrays — bounds catch the “left child of a right subtree still exceeds ancestor” case.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "def lca(node, p, q):\n    if node is None or node is p or node is q:\n        return node\n    L, R = lca(node.left, p, q), lca(node.right, p, q)\n    return node if L and R else L or R\n\ndef diameter(node):\n    ans = 0\n    def height(n):\n        nonlocal ans\n        if not n: return 0\n        L, R = height(n.left), height(n.right)\n        ans = max(ans, L + R)         # edges through n\n        return 1 + max(L, R)          # gain passed UP\n    height(node)\n    return ans\n\n# max path sum: clip negatives on the way UP, allow both sides only in ans\ndef gain(n):\n    if not n: return 0\n    L, R = max(0, gain(n.left)), max(0, gain(n.right))\n    ans = max(ans, n.val + L + R)\n    return n.val + max(L, R)"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Any “from this node, looking at both subtrees” (diameter, max path, LCA, balanced) is bottom-up. Any “does this leaf satisfy a budget I have been carrying” is top-down. Levels / width / views → BFS. Successor in BST → one right then leftmost, or walk from root with a candidate. Morris traversal is low ROI; skip it.",
          "tone": "muted"
        }
      ]
    },
    "bits": {
      "blocks": [
        {
          "type": "h2",
          "text": "Bit manipulation"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "XOR is a toggle: two of the same bit cancel. A bitmask is a set of at most ~20 items in a single int. n-1 flips every bit through the lowest 1, inclusive — AND-ing that with n deletes exactly that one 1. Two’s complement: -n is “flip all bits then add 1,” so n AND -n keeps only the lowest 1."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Op",
            "What it does",
            "Use"
          ],
          "rows": [
            [
              "x ^ x = 0, x ^ 0 = x, XOR commute",
              "Pairs cancel, order irrelevant",
              "Single number, missing number, two uniques (split by a differing bit)"
            ],
            [
              "n & (n - 1)",
              "Erase the lowest set bit",
              "popcount loop; n>0 && (n&(n-1))==0 ⇒ power of two"
            ],
            [
              "n & -n",
              "Isolate the lowest set bit as a mask",
              "Fenwick index jump; iterate bits; partition by that bit"
            ],
            [
              "n | (1<<k), n & ~(1<<k), n ^ (1<<k)",
              "set / clear / toggle k",
              "Bitmask DP transitions; presence flags"
            ],
            [
              "n >> k & 1",
              "read bit k",
              "Build XOR trie keys, count bits without popcount builtin"
            ],
            [
              "sub = (sub - 1) & mask",
              "next submask of mask, including 0 at the end",
              "Enumerate subsets of a subset, 3^n total over all masks"
            ],
            [
              "a + b = (a^b) + ((a&b)<<1)",
              "sum via XOR + carry",
              "Rare; getSum without +. Know it exists"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Two unique numbers in a sea of pairs: xor all → t has bits where they differ. Isolate lowest: t & -t. Partition the array by that bit; XOR each partition to recover each unique. Do not try to “divide t by 2.”",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "Signed Java: use >>> for logical shift on bit masks, or work in the low 32 bits with n & 0xffffffff. n & -n on Integer.MIN_VALUE is a trap — interviews stay in non-negative unless they are asking getSum.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# popcount — Kernighan\nc = 0\nwhile n:\n    n &= n - 1\n    c += 1\n\n# isolate / strip lowest 1\nlow = n & -n                 # e.g. n=0b10110 → 0b00010\nn_without = n & (n - 1)      #             → 0b10100\n\n# all submasks of mask (descending, ends at 0 — stop after processing 0)\nsub = mask\nwhile True:\n    # use sub\n    if sub == 0: break\n    sub = (sub - 1) & mask\n\n# two uniques\nt = 0\nfor x in a: t ^= x\nbit = t & -t\nx = y = 0\nfor v in a:\n    if v & bit: x ^= v\n    else: y ^= v"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Every element twice except one/two,” missing number in 0..n, power of two, count bits, reverse bits, range XOR. n ≤ 20 items “choose a subset” → mask. If they want max XOR of a pair in an array, a greedy bitwise trie is the intended Hard — see Trie (situational). Do not bit-DP a knapsack with n=100.",
          "tone": "muted"
        }
      ]
    },
    "intervals": {
      "blocks": [
        {
          "type": "h2",
          "text": "Intervals and sweep"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "After you sort, time only moves forward, so a single running value is enough. Sort by start to merge (the next interval can only glue to the current tail). Sort by end to pick the maximum number of non-overlapping (classic greedy: the one that frees the room earliest). Sweep-line: convert intervals to +1 at start and -1 at end; the running sum is current overlap."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Goal",
            "Sort key",
            "Loop rule",
            "Tie-break"
          ],
          "rows": [
            [
              "Merge overlapping",
              "start ascending",
              "if next.start <= cur.end: cur.end = max(ends). else flush cur",
              "Touching [1,2][2,3]: <= merges. Use < if half-open must stay split"
            ],
            [
              "Insert one interval",
              "already sorted",
              "three phases: strictly before, overlapping (merge), strictly after",
              "Do not binary-search unless n is huge; n log n sort of a copy is fine"
            ],
            [
              "Max non-overlapping / min removals",
              "end ascending",
              "take if start >= last_end; then last_end = this.end. Removals = n - taken",
              "This is interval scheduling. Sort-by-start is wrong here"
            ],
            [
              "Min rooms / max overlap",
              "sweep events",
              "room += d; ans = max(ans, room)",
              "If a meeting ends at t and another starts at t, process -1 BEFORE +1"
            ],
            [
              "Meeting vs busy calendar / intersection",
              "two pointers on two sorted lists",
              "intersect = [max(s), min(e)]; advance the list with the smaller end",
              "Same overlap test: a.start < b.end and b.start < a.end"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Overlap predicate (closed): a.start ≤ b.end AND b.start ≤ a.end. Half-open [s,e): a.start < b.end AND b.start < a.end. Pick one convention and stick to it for the sweep tie-break.",
          "tone": "muted"
        },
        {
          "type": "p",
          "text": "Related greedy that is not intervals: Jump Game (track farthest reachable; fail if i > farthest). Gas station (if tank goes negative, the start cannot be anywhere in the failed prefix; reset start to i+1 and tank to 0; total gas ≥ total cost is the existence check).",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# merge — sort by start\na.sort(key=lambda iv: iv[0])\nout = [a[0]]\nfor s, e in a[1:]:\n    if s <= out[-1][1]:\n        out[-1][1] = max(out[-1][1], e)\n    else:\n        out.append([s, e])\n\n# min rooms — ends before starts on a tie\nev = []\nfor s, e in intervals:\n    ev.append((s, +1)); ev.append((e, -1))\nev.sort(key=lambda t: (t[0], t[1]))     # -1 before +1 because -1 < +1\ncur = ans = 0\nfor _, d in ev:\n    cur += d\n    ans = max(ans, cur)\n\n# max non-overlap — sort by END\na.sort(key=lambda iv: iv[1])\ntaken, last = 0, -inf\nfor s, e in a:\n    if s >= last:\n        taken += 1; last = e"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Merge intervals, insert interval, meeting rooms I/II, non-overlap erase, video stitching, car pooling (difference array on positions), employee free time, interval list intersections. If times are large but sparse, compress coordinates; if they are 0..10^5, difference array is enough.",
          "tone": "muted"
        }
      ]
    },
    "trie": {
      "blocks": [
        {
          "type": "h2",
          "text": "Trie / prefix tree"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "A tree where each edge is one symbol. A path from the root is a prefix. isEnd marks a complete word, so “app” and “apple” can coexist. The ROI play is prefix pruning: if this prefix cannot lead to any remaining word, abandon the branch. XOR trie is the same tree with alphabet 0/1 on bits, high bit first — you always try the opposite bit to maximize XOR."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Op",
            "Move",
            "Invariant"
          ],
          "rows": [
            [
              "insert",
              "create missing child; mark isEnd at last char",
              "shared prefixes share nodes — that is the memory win"
            ],
            [
              "search",
              "follow children; fail on missing; require isEnd",
              "startsWith is the same without isEnd"
            ],
            [
              "Word Search II",
              "DFS board + trie together; unmark board cell; optional: delete word / decrement counts on hit",
              "Prune when node has no children left. Mark visited on the board, not in the trie"
            ],
            [
              "XOR trie (situational)",
              "32 levels, bit 31→0. insert n. query: prefer !bit if that child exists",
              "Max XOR pair / max XOR with a number in a set. Parked for most loops"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "class Node:\n    def __init__(self):\n        self.ch = {}\n        self.end = False\n\ndef insert(root, w):\n    n = root\n    for c in w:\n        n = n.ch.setdefault(c, Node())\n    n.end = True\n\n# max XOR query (32-bit). Prefer opposite bit.\ndef max_xor(root, x):\n    n, ans = root, 0\n    for b in range(31, -1, -1):\n        bit = (x >> b) & 1\n        want = 1 - bit\n        if want in n.ch:\n            ans |= 1 << b\n            n = n.ch[want]\n        else:\n            n = n.ch[bit]\n    return ans"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Implement Trie, replace words, longest word with prefixes, search suggestions, Word Search II, palindrome pairs (Advanced). XOR trie: “maximum XOR of two numbers in an array” when n is too big for O(n²). If the alphabet is tiny and the problem is exact match only, a HashSet is simpler — do not trie a two-sum.",
          "tone": "muted"
        }
      ]
    },
    "heaps": {
      "blocks": [
        {
          "type": "h2",
          "text": "Heaps / Top-K"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "A heap does not sort the array. It maintains the boundary of the answer set. For K largest, the interesting boundary is the smallest of those K — a min-heap of size K. Anything bigger than that boundary kicks the boundary out. Two heaps for median: the lower half’s max sits next to the upper half’s min; rebalance so sizes differ by at most 1."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Goal",
            "Heap",
            "Size rule",
            "Do not"
          ],
          "rows": [
            [
              "K largest / Kth largest stream",
              "min-heap of values",
              "push; if len>k pop. top is Kth largest",
              "Sort the whole n if they asked streaming or n>>k"
            ],
            [
              "K smallest",
              "max-heap (negate in Python)",
              "same size-K",
              "Min-heap of all n then pop k (works, worse complexity story)"
            ],
            [
              "Merge K sorted lists",
              "min-heap of (val, list_id, idx)",
              "push the next element of that list after pop",
              "K-way nested two-pointer without a heap"
            ],
            [
              "Running median",
              "max-heap left, min-heap right",
              "lo.top <= hi.top; sizes differ ≤1",
              "Forgetting to rebalance after every insert"
            ],
            [
              "Dijkstra / task scheduler / meeting rooms variant",
              "min-heap of (time, id)",
              "lazy skip if stale",
              "Using a heap for sliding-window max — deque wins"
            ],
            [
              "Top K frequent",
              "bucket sort O(n) or heap O(n log k)",
              "freq map first, then heap of size k",
              "Sorting all unique keys when k is tiny"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Quickselect is the O(n) expected alternative for a one-shot Kth element. In interviews, size-K heap is always accepted and easier to write without mutating-partition bugs. Use quickselect only if they demand average linear.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# Kth largest — min-heap of size k\nh = []\nfor x in a:\n    heapq.heappush(h, x)\n    if len(h) > k:\n        heapq.heappop(h)\nreturn h[0]\n\n# merge K lists\nh = []                                  # (val, i, node)  i tie-breaks equal vals\nfor i, node in enumerate(lists):\n    if node: heapq.heappush(h, (node.val, i, node))\nwhile h:\n    v, i, node = heapq.heappop(h)\n    # append v\n    if node.next: heapq.heappush(h, (node.next.val, i, node.next))\n\n# median: len(lo) == len(hi) or len(lo) == len(hi)+1\n# lo is max-heap via negatives\nif not lo or x <= -lo[0]: heapq.heappush(lo, -x)\nelse: heapq.heappush(hi, x)\nif len(lo) > len(hi) + 1: heapq.heappush(hi, -heapq.heappop(lo))\nif len(hi) > len(lo): heapq.heappush(lo, -heapq.heappop(hi))"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "“Kth,” “top K,” “merge K,” “find median from data stream,” “K closest points,” “reorganize string / task scheduler,” “smallest range covering K lists.” If K is absent and you need a full order, just sort. If you need min/max of a sliding window, that is a deque, not a heap.",
          "tone": "muted"
        }
      ]
    },
    "ll": {
      "blocks": [
        {
          "type": "h2",
          "text": "Linked lists"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "A dummy node is a fake head whose .next is the real list. It makes “delete the first node” the same code as “delete a middle node.” Reverse is three pointers rotating one splice: save next, point backward, advance. Fast/slow on a list is the same as on an array, except you must null-check fast.next before jumping two."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Op",
            "Pointers",
            "Invariant",
            "Bug"
          ],
          "rows": [
            [
              "Reverse whole list",
              "prev=None, cur=head",
              "nxt=cur.next; cur.next=prev; prev=cur; cur=nxt. New head = prev",
              "Losing nxt. Returning cur (always None)"
            ],
            [
              "Reverse k-group",
              "dummy; walk k nodes; reverse that slice; reconnect",
              "If leftover < k, do not reverse. prev_tail.next = new_head; new_tail.next = remainder",
              "Reversing the leftover tail when the spec says leave it"
            ],
            [
              "Merge two sorted",
              "dummy tail",
              "tail.next = smaller; advance that list; tail = tail.next. Then attach the rest",
              "Forgetting the leftover list after the while"
            ],
            [
              "Delete node(s)",
              "dummy; prev, cur",
              "If drop: prev.next = cur.next (prev stays). Else prev = cur. Always cur = cur.next",
              "Moving prev when you just deleted — you skip the next check"
            ],
            [
              "Cycle detect / start",
              "Floyd",
              "Meet ⇒ cycle. Then p=head, q=meet; same speed; meet at entrance",
              "Using the meeting point as the entrance without the second phase"
            ],
            [
              "Middle / palindrome",
              "slow/fast; reverse second half",
              "Even: decide first-of-second-half vs last-of-first-half via fast=head vs fast=head.next start",
              "Comparing without reversing or extra array when they asked O(1) space"
            ],
            [
              "Copy with random",
              "interleave A→A'→B→B' or hashmap",
              "First pass copy next, second random, third unzip",
              "Hashmap is fine unless they forbid extra space"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "dummy = ListNode(0, head)              # every mutate starts here\nprev, cur = None, head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev, cur = cur, nxt\n# prev is the new head\n\n# Floyd entrance\nslow = fast = head\nwhile fast and fast.next:\n    slow, fast = slow.next, fast.next.next\n    if slow is fast:\n        p = head\n        while p is not slow:\n            p, slow = p.next, slow.next\n        return p                       # entrance (or None if no break)"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Any in-place list edit, add-two-numbers, swap pairs, rotate list, partition list, LRU’s DLL. If they mention O(1) extra space, dummy + reverse + Floyd is the toolkit; do not copy into an array unless they allow it.",
          "tone": "muted"
        }
      ]
    },
    "prefix": {
      "blocks": [
        {
          "type": "h2",
          "text": "Prefix sums and difference arrays"
        },
        {
          "type": "callout",
          "title": "Mental model",
          "text": "Prefix is a running total so a subarray sum becomes a subtraction. The hashmap stores “how many prefixes had value X” so “does there exist a previous prefix that makes current - previous = K” is a lookup. Difference array is the inverse: you write +d at L and -d at R+1, then a prefix reconstructs the range updates. Product except self is the same idea with multiplication, left and right."
        },
        {
          "type": "h3",
          "text": "State transition / loop rules"
        },
        {
          "type": "table",
          "headers": [
            "Flavor",
            "Index convention",
            "Query",
            "Fatal order bug"
          ],
          "rows": [
            [
              "Range sum",
              "p[0]=0; p[i]=a[0]+..+a[i-1]  (length n+1)",
              "sum(i..j inclusive) = p[j+1]-p[i]",
              "Mixing 0-based p[i]=sum through i with this formula"
            ],
            [
              "Subarray sum = K (count or existence)",
              "running p; map count[prefix]",
              "ans += count[p-K]; then count[p] += 1",
              "Inserting p before querying — counts empty subarrays or double-counts K=0"
            ],
            [
              "Longest subarray sum = K",
              "map first-index of each prefix (do not overwrite)",
              "if p-K seen: ans = max(i - first[p-K])",
              "Overwriting the earliest index with a later one"
            ],
            [
              "2D prefix",
              "P[r][c] = sum of rectangle (1,1)..(r,c)",
              "inclusion-exclusion: D-C-B+A",
              "Off-by-one on the excluded borders"
            ],
            [
              "Difference / range increment",
              "diff[L]+=d; diff[R+1]-=d",
              "rebuild with prefix; car pooling is this on a timeline",
              "Decrementing at R instead of R+1 for closed intervals"
            ],
            [
              "Product except self / rain prefix-max",
              "left[i] and right[i] exclusive scans",
              "answer[i] = left[i] * right[i]",
              "Including a[i] in both sides"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Binary subarray with sum / nice subarrays / “exactly K” on a 0-1 array can also be sliding window. Prefix+hash works for arbitrary integers (including negatives) where a window cannot, because negatives break monotonicity of the window sum.",
          "tone": "muted"
        },
        {
          "type": "h3",
          "text": "Micro-template"
        },
        {
          "type": "snippet",
          "code": "# count subarrays with sum == k     works with negatives\ncount = {0: 1}                         # empty prefix\np = ans = 0\nfor x in a:\n    p += x\n    ans += count.get(p - k, 0)         # query\n    count[p] = count.get(p, 0) + 1     # then insert\n\n# closed range increment\ndiff = [0] * (n + 1)\nfor L, R, d in updates:                # inclusive L..R\n    diff[L] += d\n    diff[R + 1] -= d\ncur = 0\nfor i in range(n):\n    cur += diff[i]\n    a[i] += cur"
        },
        {
          "type": "h3",
          "text": "Decision triggers"
        },
        {
          "type": "p",
          "text": "Subarray sum, range sum query (immutable), pivot index, contiguous array (0/1 → ±1 prefix), max size subarray sum = K, number of submatrices sum to target, car pooling, range addition, product except self, corporate flight bookings. If the array is binary and the constraint is monotonic, window is simpler; if values can be negative, prefix+hash is the tool.",
          "tone": "muted"
        }
      ]
    }
  }
};
