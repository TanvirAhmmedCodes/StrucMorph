/* Dynamic Classroom Quiz Generator */
(function (SM) {
  SM.data.generateQuiz = function () {
    var randInt = SM.core.randInt;
    var shuffle = SM.core.shuffle;
    var qs = [];

    // Q1: Lomuto partition pass 1
    (function () {
      var arr = [];
      for (var k = 0; k < 5; k++) arr.push(randInt(12, 89));
      var pivot = arr[arr.length - 1];
      var part = arr.slice();
      var i = -1;
      for (var j = 0; j < part.length - 1; j++) {
        if (part[j] <= pivot) {
          i++;
          var t = part[i]; part[i] = part[j]; part[j] = t;
        }
      }
      var tp = part[i + 1]; part[i + 1] = part[part.length - 1]; part[part.length - 1] = tp;

      var correct = "[" + part.join(", ") + "]";
      var sorted = "[" + arr.slice().sort(function (a, b) { return a - b; }).join(", ") + "]";
      var d2 = arr.slice(); var x = d2[0]; d2[0] = d2[4]; d2[4] = x;
      var d3 = part.slice(); var y = d3[0]; d3[0] = d3[4]; d3[4] = y;
      var set = [correct, sorted, "[" + d2.join(", ") + "]", "[" + d3.join(", ") + "]"];
      var unique = [];
      set.forEach(function (v) { if (unique.indexOf(v) === -1) unique.push(v); });
      var bump = 1;
      while (unique.length < 4) {
        var f = part.slice(); f[0] += bump++;
        var s = "[" + f.join(", ") + "]";
        if (unique.indexOf(s) === -1) unique.push(s);
      }
      var opts = shuffle(unique);
      qs.push({
        tag: "Sorting / Quick Sort",
        prompt: "Array [" + arr.join(", ") + "] with last pivot = " + pivot + ". What is the array after ONE Lomuto partition pass?",
        options: opts,
        answerIndex: opts.indexOf(correct),
        explanation: "Values <= " + pivot + " move to indices 0.." + i + ", then pivot " + pivot + " swaps into index " + (i + 1) + "."
      });
    })();

    // Q2: Master Theorem
    (function () {
      var cases = [
        { e: "T(n) = 2T(n/2) + n", a: "Theta(n log n)", ex: "a=2, b=2 gives n^1 matching f(n)=n (Case 2)." },
        { e: "T(n) = 4T(n/2) + n", a: "Theta(n^2)", ex: "a=4, b=2 gives n^2 dominating n (Case 1)." },
        { e: "T(n) = 2T(n/2) + n^2", a: "Theta(n^2)", ex: "f(n)=n^2 dominates n^1 polynomially (Case 3)." },
        { e: "T(n) = T(n/2) + O(1)", a: "Theta(log n)", ex: "a=1, b=2 gives n^0=1 matching O(1) (Case 2)." }
      ];
      var pick = cases[randInt(0, cases.length - 1)];
      var opts = shuffle(["Theta(n)", "Theta(log n)", "Theta(n log n)", "Theta(n^2)"]);
      qs.push({
        tag: "Recurrences / Master Theorem",
        prompt: "Solve the recurrence: " + pick.e,
        options: opts,
        answerIndex: opts.indexOf(pick.a),
        explanation: pick.ex
      });
    })();

    // Q3: Max-Heap Extract-Max
    (function () {
      var opts = shuffle(["[84, 78, 50, 42, 60]", "[78, 84, 50, 42, 60]", "[84, 78, 42, 50, 60]", "[60, 78, 84, 42, 50]"]);
      qs.push({
        tag: "Heaps / Priority Queue",
        prompt: "Given Max-Heap [95, 78, 84, 42, 60, 50], what is the heap after extractMax()?",
        options: opts,
        answerIndex: opts.indexOf("[84, 78, 50, 42, 60]"),
        explanation: "Replace root 95 with last element 50, then sift down by swapping with larger child 84."
      });
    })();

    // Q4: Shortest Path Algorithm Choice
    (function () {
      var opts = shuffle(["Bellman-Ford Algorithm", "Dijkstra's Algorithm", "Breadth-First Search", "Kruskal MST"]);
      qs.push({
        tag: "Graphs / Shortest Path",
        prompt: "Which algorithm supports negative edge weights AND detects negative-weight cycles?",
        options: opts,
        answerIndex: opts.indexOf("Bellman-Ford Algorithm"),
        explanation: "Bellman-Ford relaxes all edges V-1 times and checks one more pass for cycle detection."
      });
    })();

    // Q5: Sorting Stability
    (function () {
      var opts = shuffle(["Merge Sort", "Heap Sort", "Quick Sort", "Selection Sort"]);
      qs.push({
        tag: "Sorting / Properties",
        prompt: "Which comparison sort guarantees O(n log n) worst-case time AND stability?",
        options: opts,
        answerIndex: opts.indexOf("Merge Sort"),
        explanation: "Merge Sort guarantees O(n log n) in all cases and keeps equal keys in their original order."
      });
    })();

    return qs;
  };
})(window.StrucMorph);
