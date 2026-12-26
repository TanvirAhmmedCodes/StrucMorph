/* Classic CLRS Graph Network Presets */
(function (SM) {
  SM.data.graphs = {
    medium: {
      name: "Medium Weighted (8 Nodes, Undirected)",
      directed: false,
      nodes: [
        { id: "A", x: 100, y: 185 }, { id: "B", x: 240, y: 85 },
        { id: "C", x: 240, y: 285 }, { id: "D", x: 400, y: 85 },
        { id: "E", x: 400, y: 205 }, { id: "F", x: 400, y: 315 },
        { id: "G", x: 560, y: 110 }, { id: "H", x: 560, y: 270 }
      ],
      edges: [
        { u: "A", v: "B", w: 4 }, { u: "A", v: "C", w: 8 },
        { u: "B", v: "C", w: 11 }, { u: "B", v: "D", w: 8 },
        { u: "C", v: "E", w: 7 }, { u: "C", v: "F", w: 1 },
        { u: "D", v: "E", w: 2 }, { u: "D", v: "G", w: 7 },
        { u: "E", v: "F", w: 6 }, { u: "E", v: "H", w: 4 },
        { u: "F", v: "H", w: 2 }, { u: "G", v: "H", w: 14 }
      ]
    },
    small: {
      name: "Small Directed Weighted (5 Nodes)",
      directed: true,
      nodes: [
        { id: "0", x: 120, y: 195 }, { id: "1", x: 280, y: 90 },
        { id: "2", x: 470, y: 90 }, { id: "3", x: 540, y: 265 },
        { id: "4", x: 280, y: 285 }
      ],
      edges: [
        { u: "0", v: "1", w: 10 }, { u: "0", v: "4", w: 5 },
        { u: "1", v: "2", w: 1 }, { u: "1", v: "4", w: 2 },
        { u: "2", v: "3", w: 4 }, { u: "3", v: "0", w: 7 },
        { u: "4", v: "2", w: 9 }, { u: "4", v: "3", w: 2 }
      ]
    },
    negative_weight: {
      name: "CLRS Bellman-Ford (Negative Weights)",
      directed: true,
      nodes: [
        { id: "s", x: 95, y: 190 }, { id: "t", x: 270, y: 90 },
        { id: "y", x: 270, y: 290 }, { id: "x", x: 470, y: 90 },
        { id: "z", x: 470, y: 290 }
      ],
      edges: [
        { u: "s", v: "t", w: 6 }, { u: "s", v: "y", w: 7 },
        { u: "t", v: "x", w: 5 }, { u: "t", v: "y", w: 8 },
        { u: "t", v: "z", w: -4 }, { u: "x", v: "t", w: -2 },
        { u: "y", v: "x", w: -3 }, { u: "y", v: "z", w: 9 },
        { u: "z", v: "s", w: 2 }, { u: "z", v: "x", w: 7 }
      ]
    },
    negative_cycle: {
      name: "Negative Cycle (B -> C -> D -> B = -3)",
      directed: true,
      nodes: [
        { id: "A", x: 95, y: 190 }, { id: "B", x: 250, y: 190 },
        { id: "C", x: 400, y: 95 }, { id: "D", x: 420, y: 285 },
        { id: "E", x: 575, y: 285 }
      ],
      edges: [
        { u: "A", v: "B", w: 5 }, { u: "B", v: "C", w: 2 },
        { u: "C", v: "D", w: -6 }, { u: "D", v: "B", w: 1 },
        { u: "D", v: "E", w: 4 }
      ]
    },
    flow_network: {
      name: "CLRS Max-Flow Network (Max = 23)",
      directed: true,
      nodes: [
        { id: "s", x: 85, y: 190 }, { id: "v1", x: 245, y: 95 },
        { id: "v2", x: 245, y: 285 }, { id: "v3", x: 435, y: 95 },
        { id: "v4", x: 435, y: 285 }, { id: "t", x: 590, y: 190 }
      ],
      edges: [
        { u: "s", v: "v1", w: 16 }, { u: "s", v: "v2", w: 13 },
        { u: "v1", v: "v2", w: 10 }, { u: "v1", v: "v3", w: 12 },
        { u: "v2", v: "v1", w: 4 }, { u: "v2", v: "v4", w: 14 },
        { u: "v3", v: "v2", w: 9 }, { u: "v3", v: "t", w: 20 },
        { u: "v4", v: "v3", w: 7 }, { u: "v4", v: "t", w: 4 }
      ]
    }
  };
})(window.StrucMorph);
