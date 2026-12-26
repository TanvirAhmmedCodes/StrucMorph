/* Deep SVG Diagrams & Custom Dry-Run Generators for Classroom Dry-Run Mode */
(function (SM) {
  function isDark() {
    return document.body.classList.contains("dark-theme");
  }

  SM.modules.lectureDiagrams = {
    renderMergeTree: function (arr, stepIdx) {
      var dark = isDark();
      var txt = dark ? "#e2e8f0" : "#0f172a";
      var muted = dark ? "#94a3b8" : "#64748b";
      var boxBg = dark ? "#151b26" : "#f8fafc";
      var hiBg = dark ? "rgba(56,189,248,0.22)" : "#e0f2fe";
      var hiBd = "#38bdf8";
      var doneBg = dark ? "rgba(34,197,94,0.2)" : "#dcfce7";
      var doneBd = "#22c55e";
      var bd = dark ? "#334155" : "#cbd5e1";

      var isFinal = stepIdx >= 4;
      var L = arr.slice(0, Math.ceil(arr.length / 2));
      var R = arr.slice(Math.ceil(arr.length / 2));
      var rootLabel = "[" + arr.join(", ") + "]";
      var leftLabel = "[" + L.join(", ") + "]";
      var rightLabel = "[" + R.join(", ") + "]";

      return '<svg viewBox="0 0 680 205" style="width:100%;height:auto;display:block;">' +
        '<line x1="340" y1="50" x2="180" y2="105" stroke="' + muted + '" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="340" y1="50" x2="500" y2="105" stroke="' + muted + '" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="180" y1="145" x2="340" y2="178" stroke="' + (isFinal ? doneBd : hiBd) + '" stroke-width="2"/>' +
        '<line x1="500" y1="145" x2="340" y2="178" stroke="' + (isFinal ? doneBd : hiBd) + '" stroke-width="2"/>' +
        '<rect x="150" y="14" width="380" height="36" rx="8" fill="' + boxBg + '" stroke="' + bd + '" stroke-width="1.5"/>' +
        '<text x="340" y="37" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" fill="' + txt + '">Divide: ' + rootLabel + '</text>' +
        '<rect x="45" y="105" width="270" height="40" rx="8" fill="' + (stepIdx >= 1 ? hiBg : boxBg) + '" stroke="' + (stepIdx >= 1 ? hiBd : bd) + '" stroke-width="2"/>' +
        '<text x="180" y="122" text-anchor="middle" font-size="10" fill="' + muted + '">Left Stack (L)</text>' +
        '<text x="180" y="137" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">' + leftLabel + '</text>' +
        '<rect x="365" y="105" width="270" height="40" rx="8" fill="' + (stepIdx >= 1 ? hiBg : boxBg) + '" stroke="' + (stepIdx >= 1 ? hiBd : bd) + '" stroke-width="2"/>' +
        '<text x="500" y="122" text-anchor="middle" font-size="10" fill="' + muted + '">Right Stack (R)</text>' +
        '<text x="500" y="137" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">' + rightLabel + '</text>' +
        '<rect x="140" y="164" width="400" height="34" rx="8" fill="' + (isFinal ? doneBg : boxBg) + '" stroke="' + (isFinal ? doneBd : bd) + '" stroke-width="2"/>' +
        '<text x="340" y="185" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">Merge Output: [' + arr.join(", ") + ']</text>' +
        '</svg>';
    },

    renderHeapTree: function (arr, focusIdx) {
      var dark = isDark();
      var txt = dark ? "#f8fafc" : "#0f172a";
      var muted = dark ? "#94a3b8" : "#64748b";
      var n = arr.length;
      if (!n) return "";
      var coords = [];
      var w = 680;
      var i;
      for (i = 0; i < n; i++) {
        var idx1 = i + 1;
        var level = Math.floor(Math.log(idx1) / Math.LN2);
        var posInLevel = idx1 - Math.pow(2, level);
        var countInLevel = Math.pow(2, level);
        var x = (w / (countInLevel + 1)) * (posInLevel + 1);
        var y = 36 + level * 58;
        coords.push({ x: x, y: y, v: arr[i], idx1: idx1 });
      }
      var sel1 = focusIdx || 1;
      var parent1 = sel1 > 1 ? Math.floor(sel1 / 2) : -1;
      var left1 = sel1 * 2 <= n ? sel1 * 2 : -1;
      var right1 = sel1 * 2 + 1 <= n ? sel1 * 2 + 1 : -1;

      var edges = "";
      for (i = 1; i < n; i++) {
        var p = Math.floor((i + 1) / 2) - 1;
        var activeEdge = (i + 1 === left1 || i + 1 === right1) || (i + 1 === sel1 && p + 1 === parent1);
        edges += '<line x1="' + coords[p].x + '" y1="' + coords[p].y + '" x2="' + coords[i].x + '" y2="' + coords[i].y + '" stroke="' + (activeEdge ? "#38bdf8" : muted) + '" stroke-width="' + (activeEdge ? 3 : 1.6) + '"/>';
      }
      var nodes = "";
      for (i = 0; i < n; i++) {
        var c = coords[i];
        var isSel = c.idx1 === sel1;
        var isChild = c.idx1 === left1 || c.idx1 === right1;
        var isPar = c.idx1 === parent1;
        var fill = isSel ? "#38bdf8" : isChild ? (dark ? "#1e3a5f" : "#dbeafe") : isPar ? (dark ? "#422006" : "#fef3c7") : (dark ? "#151b26" : "#ffffff");
        var stroke = isSel ? "#0284c7" : isChild ? "#38bdf8" : isPar ? "#f59e0b" : (dark ? "#475569" : "#94a3b8");
        var tcol = isSel ? "#0f172a" : txt;
        nodes += '<g class="heap-node-hit" data-heap-idx="' + c.idx1 + '">' +
          '<circle cx="' + c.x + '" cy="' + c.y + '" r="19" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
          '<text x="' + c.x + '" y="' + (c.y + 4) + '" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + tcol + '">' + c.v + '</text>' +
          '<text x="' + c.x + '" y="' + (c.y + 30) + '" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono,monospace" fill="' + muted + '">[' + c.idx1 + ']</text>' +
          '</g>';
      }
      var maxLvl = Math.floor(Math.log(n) / Math.LN2);
      var h = Math.max(190, 76 + maxLvl * 58);
      var info = "Selected [" + sel1 + "] = " + arr[sel1 - 1] +
        " | Parent [" + (parent1 > 0 ? parent1 : "-") + "]" +
        " | Left [" + (left1 > 0 ? left1 : "-") + "]" +
        " | Right [" + (right1 > 0 ? right1 : "-") + "]";
      return '<div style="font-size:0.78rem;color:var(--text-muted);text-align:center;margin-bottom:6px;font-family:var(--font-mono);">' + info + '</div>' +
        '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;display:block;">' + edges + nodes + '</svg>';
    },

    renderHuffmanTree: function (stepIdx) {
      var dark = isDark();
      var txt = dark ? "#f8fafc" : "#0f172a";
      var muted = dark ? "#94a3b8" : "#64748b";
      var bg = dark ? "#151b26" : "#ffffff";
      var bd = dark ? "#475569" : "#cbd5e1";
      var hi = stepIdx >= 2 ? "#38bdf8" : "#64748b";
      var done = stepIdx >= 3 ? "#22c55e" : "#38bdf8";

      return '<svg viewBox="0 0 680 250" style="width:100%;height:auto;display:block;">' +
        '<line x1="340" y1="30" x2="180" y2="85" stroke="' + done + '" stroke-width="2.2"/>' +
        '<text x="248" y="52" font-size="11" font-weight="700" fill="#38bdf8">0</text>' +
        '<line x1="340" y1="30" x2="490" y2="85" stroke="' + done + '" stroke-width="2.2"/>' +
        '<text x="425" y="52" font-size="11" font-weight="700" fill="#f59e0b">1</text>' +
        '<line x1="490" y1="85" x2="395" y2="145" stroke="' + hi + '" stroke-width="2"/>' +
        '<text x="430" y="112" font-size="11" font-weight="700" fill="#38bdf8">0</text>' +
        '<line x1="490" y1="85" x2="575" y2="145" stroke="' + hi + '" stroke-width="2"/>' +
        '<text x="542" y="112" font-size="11" font-weight="700" fill="#f59e0b">1</text>' +
        '<line x1="395" y1="145" x2="345" y2="205" stroke="' + muted + '" stroke-width="1.8"/>' +
        '<text x="358" y="176" font-size="10" font-weight="700" fill="#38bdf8">0</text>' +
        '<line x1="395" y1="145" x2="445" y2="205" stroke="' + muted + '" stroke-width="1.8"/>' +
        '<text x="427" y="176" font-size="10" font-weight="700" fill="#f59e0b">1</text>' +
        '<line x1="575" y1="145" x2="525" y2="205" stroke="' + muted + '" stroke-width="1.8"/>' +
        '<text x="537" y="176" font-size="10" font-weight="700" fill="#38bdf8">0</text>' +
        '<line x1="575" y1="145" x2="625" y2="205" stroke="' + muted + '" stroke-width="1.8"/>' +
        '<text x="607" y="176" font-size="10" font-weight="700" fill="#f59e0b">1</text>' +
        '<circle cx="340" cy="30" r="18" fill="' + bg + '" stroke="' + done + '" stroke-width="2.2"/>' +
        '<text x="340" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">100</text>' +
        '<rect x="135" y="68" width="90" height="34" rx="8" fill="' + (dark ? "rgba(34,197,94,0.2)" : "#dcfce7") + '" stroke="#22c55e" stroke-width="2"/>' +
        '<text x="180" y="89" text-anchor="middle" font-size="11" font-family="JetBrains Mono,monospace" font-weight="700" fill="' + txt + '">a:45 (0)</text>' +
        '<circle cx="490" cy="85" r="18" fill="' + bg + '" stroke="' + hi + '" stroke-width="2"/>' +
        '<text x="490" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">55</text>' +
        '<circle cx="395" cy="145" r="17" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.8"/>' +
        '<text x="395" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + txt + '">25</text>' +
        '<circle cx="575" cy="145" r="17" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.8"/>' +
        '<text x="575" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + txt + '">30</text>' +
        '<rect x="303" y="196" width="84" height="32" rx="6" fill="' + bg + '" stroke="' + bd + '"/>' +
        '<text x="345" y="216" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">c:12 (100)</text>' +
        '<rect x="403" y="196" width="84" height="32" rx="6" fill="' + bg + '" stroke="' + bd + '"/>' +
        '<text x="445" y="216" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">b:13 (101)</text>' +
        '<rect x="492" y="196" width="84" height="32" rx="6" fill="' + bg + '" stroke="' + bd + '"/>' +
        '<text x="534" y="216" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono,monospace" fill="' + txt + '">f5+e9=14</text>' +
        '<rect x="583" y="196" width="84" height="32" rx="6" fill="' + bg + '" stroke="' + bd + '"/>' +
        '<text x="625" y="216" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">d:16 (111)</text>' +
        '<text x="150" y="160" text-anchor="middle" font-size="11" font-family="JetBrains Mono,monospace" fill="' + muted + '">Fixed: 300,000 bits</text>' +
        '<text x="150" y="180" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" font-weight="700" fill="#22c55e">Huffman: 224,000 bits (-25.3%)</text>' +
        '</svg>';
    },

    renderFlowDual: function (stepIdx) {
      var dark = isDark();
      var txt = dark ? "#f8fafc" : "#0f172a";
      var muted = dark ? "#94a3b8" : "#64748b";
      var bg = dark ? "#151b26" : "#ffffff";
      var f1 = stepIdx >= 1 ? 12 : 0;
      var f2 = stepIdx >= 2 ? 7 : 0;
      var f3 = stepIdx >= 3 ? 4 : 0;
      var total = f1 + f2 + f3;
      var augCol = stepIdx === 1 ? "#38bdf8" : stepIdx === 2 ? "#f59e0b" : stepIdx === 3 ? "#22c55e" : muted;
      return '<svg viewBox="0 0 680 185" style="width:100%;height:auto;display:block;">' +
        '<text x="165" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">Flow Network G (flow / capacity)</text>' +
        '<text x="515" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">Residual Graph G_f (Total Flow = ' + total + ')</text>' +
        '<line x1="65" y1="95" x2="165" y2="52" stroke="' + augCol + '" stroke-width="2.4"/>' +
        '<line x1="65" y1="95" x2="165" y2="140" stroke="' + muted + '" stroke-width="2"/>' +
        '<line x1="165" y1="52" x2="275" y2="95" stroke="' + augCol + '" stroke-width="2.4"/>' +
        '<line x1="165" y1="140" x2="275" y2="95" stroke="' + muted + '" stroke-width="2"/>' +
        '<text x="108" y="64" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">' + f1 + '/16</text>' +
        '<text x="108" y="132" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">' + (f2 + f3) + '/13</text>' +
        '<text x="225" y="64" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">' + f1 + '/12</text>' +
        '<text x="225" y="132" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">' + (f2 + f3) + '/14</text>' +
        '<circle cx="65" cy="95" r="18" fill="' + bg + '" stroke="#38bdf8" stroke-width="2.2"/><text x="65" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">s</text>' +
        '<circle cx="165" cy="52" r="16" fill="' + bg + '" stroke="' + muted + '" stroke-width="1.8"/><text x="165" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">u</text>' +
        '<circle cx="165" cy="140" r="16" fill="' + bg + '" stroke="' + muted + '" stroke-width="1.8"/><text x="165" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">v</text>' +
        '<circle cx="275" cy="95" r="18" fill="' + bg + '" stroke="#22c55e" stroke-width="2.2"/><text x="275" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">t</text>' +
        '<line x1="340" y1="26" x2="340" y2="170" stroke="' + muted + '" stroke-dasharray="4 4"/>' +
        '<line x1="405" y1="95" x2="510" y2="52" stroke="' + augCol + '" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<line x1="405" y1="95" x2="510" y2="140" stroke="' + muted + '" stroke-width="2"/>' +
        '<line x1="510" y1="52" x2="620" y2="95" stroke="' + (f1 >= 12 ? "#ef4444" : augCol) + '" stroke-width="2"/>' +
        '<line x1="510" y1="140" x2="620" y2="95" stroke="' + muted + '" stroke-width="2"/>' +
        '<text x="450" y="64" font-size="10" font-family="JetBrains Mono,monospace" fill="#38bdf8">res=' + (16 - f1) + '</text>' +
        '<text x="448" y="132" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">res=' + (13 - f2 - f3) + '</text>' +
        '<text x="568" y="64" font-size="10" font-family="JetBrains Mono,monospace" fill="' + (f1 >= 12 ? "#ef4444" : txt) + '">' + (f1 >= 12 ? "full" : "res=12") + '</text>' +
        '<text x="566" y="132" font-size="10" font-family="JetBrains Mono,monospace" fill="' + txt + '">res=' + (14 - f2 - f3) + '</text>' +
        '<circle cx="405" cy="95" r="18" fill="' + bg + '" stroke="#38bdf8" stroke-width="2.2"/><text x="405" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">s</text>' +
        '<circle cx="510" cy="52" r="16" fill="' + bg + '" stroke="' + muted + '" stroke-width="1.8"/><text x="510" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">u</text>' +
        '<circle cx="510" cy="140" r="16" fill="' + bg + '" stroke="' + muted + '" stroke-width="1.8"/><text x="510" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">v</text>' +
        '<circle cx="620" cy="95" r="18" fill="' + bg + '" stroke="#22c55e" stroke-width="2.2"/><text x="620" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="' + txt + '">t</text>' +
        '</svg>';
    },

    buildCustomSteps: function (topicKey, rawArr) {
      var a = rawArr.slice();
      var steps = [];
      if (topicKey === "insertion") {
        steps.push({ label: "Initial Array (1-indexed)", key: "-", sortedEnd: 1, arr: a.slice(), hi: [], line: 0, note: "Start with A[1] = " + a[0] + " sorted.", noteBn: "শুরুতে A[1] = " + a[0] + " কে সর্টেড ধরা হয়েছে।" });
        for (var j = 1; j < a.length; j++) {
          var key = a[j];
          var i = j - 1;
          while (i >= 0 && a[i] > key) {
            a[i + 1] = a[i];
            i--;
          }
          a[i + 1] = key;
          steps.push({
            label: "Pass " + j + ": key = " + key + " (j=" + (j + 1) + ")",
            key: String(key),
            sortedEnd: j + 1,
            arr: a.slice(),
            hi: [i + 1],
            line: 6,
            note: "Shifted elements > " + key + " right and inserted key at index " + (i + 2) + ".",
            noteBn: key + "-এর বড় মানগুলো ডানে সরিয়ে ইনডেক্স " + (i + 2) + "-এ বসানো হয়েছে।"
          });
        }
        return steps;
      }
      if (topicKey === "quick") {
        steps.push({ label: "Initial (pivot x = " + a[a.length - 1] + ")", key: "x=" + a[a.length - 1], sortedEnd: 0, arr: a.slice(), hi: [a.length - 1], line: 1, note: "Lomuto partition picks last element as pivot.", noteBn: "Lomuto পার্টিশনে শেষ মানটিকে pivot হিসেবে নেওয়া হয়।" });
        var pv = a[a.length - 1];
        var qi = -1;
        for (var qj = 0; qj < a.length - 1; qj++) {
          if (a[qj] <= pv) {
            qi++;
            var tmp = a[qi]; a[qi] = a[qj]; a[qj] = tmp;
            steps.push({ label: "Swap at j=" + (qj + 1) + " (" + a[qi] + " <= " + pv + ")", key: "i=" + (qi + 1), sortedEnd: 0, arr: a.slice(), hi: [qi, qj], line: 5, note: "Moved " + a[qi] + " into the <= pivot zone.", noteBn: a[qi] + " মানটিকে pivot-এর বাম জোনে সরানো হয়েছে।" });
          }
        }
        var tp = a[qi + 1]; a[qi + 1] = a[a.length - 1]; a[a.length - 1] = tp;
        steps.push({ label: "Place Pivot at pos " + (qi + 2), key: "q=" + (qi + 2), sortedEnd: 0, arr: a.slice(), hi: [qi + 1], line: 6, note: "Pivot " + pv + " is now in its final sorted position.", noteBn: "Pivot " + pv + " তার চূড়ান্ত অবস্থানে বসে গেছে।" });
        return steps;
      }
      if (topicKey === "heap") {
        var n = a.length;
        function maxHeapify(arr, size, root) {
          var largest = root;
          var l = 2 * root + 1;
          var r = 2 * root + 2;
          if (l < size && arr[l] > arr[largest]) largest = l;
          if (r < size && arr[r] > arr[largest]) largest = r;
          if (largest !== root) {
            var t = arr[root]; arr[root] = arr[largest]; arr[largest] = t;
            maxHeapify(arr, size, largest);
          }
        }
        steps.push({ label: "Initial Unheapified Array", key: "n=" + n, sortedEnd: 0, arr: a.slice(), hi: [], line: 0, note: "Click any tree node below to inspect parent & children.", noteBn: "প্যারেন্ট ও চাইল্ড দেখতে নিচের ট্রির যেকোনো নোডে ক্লিক করুন।" });
        for (var hi = Math.floor(n / 2) - 1; hi >= 0; hi--) maxHeapify(a, n, hi);
        steps.push({ label: "After BuildMaxHeap O(n)", key: "max=" + a[0], sortedEnd: 0, arr: a.slice(), hi: [0], line: 2, note: "Root A[1] = " + a[0] + " is now the maximum element.", noteBn: "রুট A[1] = " + a[0] + " এখন সবচেয়ে বড় মান।" });
        for (var end = n - 1; end > 0; end--) {
          var t2 = a[0]; a[0] = a[end]; a[end] = t2;
          maxHeapify(a, end, 0);
          steps.push({ label: "Extract Max -> pos " + (end + 1), key: "max=" + a[0], sortedEnd: 0, arr: a.slice(), hi: [end], line: 4, note: "Swapped max to end and re-heapified A[1.." + end + "].", noteBn: "সর্বোচ্চ মান শেষে রেখে বাকি অংশ আবার Max-Heap করা হয়েছে।" });
        }
        return steps;
      }
      if (topicKey === "merge") {
        var mid = Math.ceil(a.length / 2);
        var left = a.slice(0, mid).sort(function (x, y) { return x - y; });
        var right = a.slice(mid).sort(function (x, y) { return x - y; });
        steps.push({ label: "Sorted Left & Right Halves", key: "L | R", sortedEnd: 0, arr: left.concat(right), hi: [0, mid], line: 2, note: "Left = [" + left.join(", ") + "], Right = [" + right.join(", ") + "].", noteBn: "বাম অংশ = [" + left.join(", ") + "], ডান অংশ = [" + right.join(", ") + "]।" });
        var merged = [];
        var li = 0, ri = 0;
        while (li < left.length || ri < right.length) {
          var pick;
          if (ri >= right.length || (li < left.length && left[li] <= right[ri])) {
            pick = left[li++];
          } else {
            pick = right[ri++];
          }
          merged.push(pick);
          var snap = merged.concat(left.slice(li)).concat(right.slice(ri));
          steps.push({ label: "Merge pick " + pick, key: String(pick), sortedEnd: merged.length, arr: snap, hi: [merged.length - 1], line: 5, note: "Picked smaller front value " + pick + " into output.", noteBn: "ছোট সামনের মান " + pick + " আউটপুটে নেওয়া হয়েছে।" });
        }
        return steps;
      }
      return null;
    }
  };
})(window.StrucMorph);
