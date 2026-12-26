/* 22-Intersection Dhaka Metropolitan Road Network */
(function (SM) {
  SM.data.dhaka = {
    nodes: [
      { id: "Uttara", x: 280, y: 42 }, { id: "Airport", x: 295, y: 92 },
      { id: "Mirpur-10", x: 145, y: 125 }, { id: "Mirpur-1", x: 95, y: 190 },
      { id: "Banani", x: 325, y: 145 }, { id: "Gulshan-2", x: 445, y: 132 },
      { id: "Gulshan-1", x: 455, y: 195 }, { id: "Mohakhali", x: 325, y: 208 },
      { id: "Badda", x: 560, y: 210 }, { id: "Rampura", x: 535, y: 278 },
      { id: "Farmgate", x: 225, y: 245 }, { id: "Dhanmondi-27", x: 145, y: 282 },
      { id: "Dhanmondi-32", x: 175, y: 335 }, { id: "Karwan_Bazar", x: 292, y: 286 },
      { id: "Science_Lab", x: 235, y: 368 }, { id: "New_Market", x: 200, y: 425 },
      { id: "Shahbagh", x: 338, y: 356 }, { id: "Khilgaon", x: 560, y: 352 },
      { id: "Paltan", x: 438, y: 378 }, { id: "Old_Dhaka", x: 305, y: 452 },
      { id: "Motijheel", x: 472, y: 438 }, { id: "Jatrabari", x: 615, y: 455 }
    ],
    edges: [
      ["Uttara", "Airport", 10, 4200], ["Airport", "Banani", 18, 3600],
      ["Airport", "Mirpur-10", 25, 2400], ["Mirpur-10", "Mirpur-1", 10, 2100],
      ["Mirpur-10", "Farmgate", 28, 2800], ["Mirpur-1", "Dhanmondi-27", 22, 2000],
      ["Banani", "Gulshan-2", 8, 2200], ["Gulshan-2", "Gulshan-1", 7, 2600],
      ["Banani", "Mohakhali", 10, 3800], ["Mohakhali", "Gulshan-1", 8, 2300],
      ["Gulshan-1", "Badda", 9, 2000], ["Badda", "Rampura", 12, 2200],
      ["Mohakhali", "Rampura", 15, 1900], ["Mohakhali", "Farmgate", 16, 3500],
      ["Farmgate", "Karwan_Bazar", 6, 3200], ["Farmgate", "Dhanmondi-27", 12, 2100],
      ["Dhanmondi-27", "Dhanmondi-32", 7, 2000], ["Dhanmondi-32", "Science_Lab", 8, 2400],
      ["Science_Lab", "New_Market", 5, 2200], ["Science_Lab", "Shahbagh", 8, 2600],
      ["Karwan_Bazar", "Shahbagh", 9, 3000], ["Shahbagh", "Paltan", 10, 2700],
      ["Paltan", "Motijheel", 5, 3100], ["Rampura", "Khilgaon", 11, 2000],
      ["Khilgaon", "Motijheel", 14, 2400], ["New_Market", "Old_Dhaka", 15, 1800],
      ["Old_Dhaka", "Motijheel", 16, 2000], ["Motijheel", "Jatrabari", 18, 3200]
    ]
  };
})(window.StrucMorph);
