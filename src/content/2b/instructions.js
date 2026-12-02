// EDIT THIS FILE to change the instructions for experiment 2b.
// HTML is allowed inside text. Keep the surrounding JavaScript backticks.
export default [
  { id: "page_1", title: "Welcome!",
    text: `
            <p>Welcome! In this study, you will read the rules of a maze game, complete some practice examples and then answer a few questions.</p>

            <p>
              In each round, you will see a <strong>4 × 4 grid</strong>. 
              In the grid, <strong>one cell will be red</strong>, and that is the cell you must start from. 
              <strong>Another cell will be green</strong>, and that is the cell you must reach. 
              
            </p>

            <div class="instruction-figure">
              <img
                src="instructions/instr_minimal_before_adding_orange_empty.png"
                alt="A grid with a red starting cell and a green destination cell."
                class="example-image small-image"
              />
            </div>

            <p>
              Your goal is to reach the green cell while <strong>earning as many points as possible</strong>.
            </p>
          `
  },
  { id: "page_2", title: "Legal moves",
    text: `
            <p>
              <strong>Click on the red cell to start</strong>, then click on each
              cell you want to visit until you reach the green cell.
              A <strong>black dot</strong> will mark each selected cell.
            </p>

            <p>
              Each move must take you to a cell immediately <strong>above, below, to the left, or to the right</strong> of your current cell.
              <strong>Diagonal moves are not allowed</strong>, and you <strong>cannot visit the same cell twice</strong>.
            </p>

            <p>
              In the example below, the <strong>first two paths from the left are valid</strong>, while the <strong>third path is invalid</strong>.
            </p>

            <div class="instruction-figure">
              <img
                src="instructions/correct_and_wrong_movements.png"
                alt="Two valid paths and one invalid path with a diagonal move."
                class="example-image"
              />
            </div>

            <p>
              If you try to make an invalid move, an error message will appear.
              That cell will not be selected, and you will have to click on another one. 
            </p>
          `
  },
  { id: "page_3", title: "Points: extra cells",
    text: `

            <p>
              In every grid, there are many possible paths of different lengths that connect the red cell to the green cell.
            </p>
            <p>
              <strong>You lose 1 point for every extra cell you visit beyond the shortest possible path from red to green</strong>. 
              For example, a path with <strong>one extra cell costs 1 point</strong>, a path with <strong>two extra cells costs 2 points</strong>, and so on.
            </p>

            <p>
              In the grids below, the minimum number of cells from red to green (excluding the red and the green cells themselves) is 5. 
            </p>

            <p>
              The <strong>first two paths from the left are both shortest paths</strong>, so neither receives an extra-cell penalty.
              The <strong>third path however uses four extra cells</strong>, so it would cost <strong> -4 points</strong>.
            </p>

            <div class="instruction-figure">
              <img
                src="instructions/points_for_minimal_path.png"
                alt="Two shortest paths and a longer path with four extra cells."
                class="example-image"
              />
            </div>

          `
  },
  { id: "page_4", title: "Points: orange cells",
    text: `
            <p>
              In the grids, apart from the red and the green cells, there will also be other colored cells. <strong>Blue and yellow cells do not affect your score, however, you lose 4 points for every purple cell you visit and you gain 2 points for every orange cell you visit.</strong>
            </p>

            <p>
              Below, you can see three possible paths with 3 cells selected. All paths are shortest paths, so none receives an extra-cell penalty.
              However, the <strong>first path contains no orange or purple cell and thus earns 0 points</strong>.
              The <strong>second one includes one orange cell and thus earns 2 points</strong>.
              The <strong>third one includes one purple cell and thus loses 4 points</strong>.
            </p>

            <div class="instruction-figure">
              <img
                src="instructions/orange_and_purple_points_example.png"
                alt="Three shortest paths: one earns zero points, the second earns two, and the third loses four."
                class="example-image"
              />
            </div>

          `
  },
  { id: "page_5", title: "First practice",
    text: `
            <p>
              You will now complete <strong>two practice rounds</strong>.
              In each round, you will see two possible paths: <strong>Option A</strong> and <strong>Option B</strong>. Click on the path that earns
              <strong>more points</strong>.
            </p>

            <div class="instruction-figure">
              <img
                src="instructions/forced_choice_possible_paths.png"
                alt="Option A earns zero points; Option B earns two points."
                class="example-image"
              />
            </div>

            <p>
              In this example, <strong>Option B is correct</strong>, as
              it earns <strong>2 points</strong>, while Option A earns
              <strong>0 points</strong>.
            </p>

            <p>
              Once you select an option, you will read an explanation of
              why the path you selected was the correct choice or not. 
            </p>

            

          
<p><strong>After the practice rounds, you will have to select paths in two examples and explain why you think those paths are optimal.</strong> You will not receive feedback on those two examples.</p>`
  },
];
