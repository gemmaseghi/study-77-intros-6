// EDIT THESE 2c STARTER EXAMPLES. Example 1 has no purple; example 2 introduces it.
// Empty image draws the grid directly; add an image only if its cells match maze.
// Optional image: put a cropped grid picture in public/examples/ and set image below.
// Example: image: "examples/my_maze.png". Leave empty to draw the grid from maze.
// Exactly TWO examples. Coordinates are [row, column], starting at 0.
// min_cells includes the start and destination. Update it when changing the grid.
export default [
  { id: 'example_1', image: '', start: [3,0], end: [3,3], min_cells: 4, maze: [
    ['white','yellow','white','white'], ['white','white','white','orange'],
    ['white','white','white','white'], ['red','blue','white','green']
  ]},
  { id: 'example_2', image: 'examples/example_2_2a.png', start: [0,0], end: [3,1], min_cells: 5, maze: [
    ['red','purple','white','white'], ['yellow','white','white','blue'],
    ['white','white','white','white'], ['orange','green','white','orange']
  ]}
];
