
// min_cells includes the start and destination. Update it when changing the grid.
export default [
  { id: 'example_1', image: 'examples/example_1_3.png', start: [0,1], end: [2,3], min_cells: 5, maze: [
    ['white','red','orange','orange'], ['white','blue','white','yellow'],
    ['blue','white','purple','green'], ['white','yellow','white','purple']
  ]},
  { id: 'example_2', image: 'examples/example_2_3.png', start: [1,0], end: [1,3], min_cells: 4, maze: [
    ['purple','white','white','yellow'], ['red','white','purple','green'],
    ['white','blue','white','orange'], ['white','yellow','white','white']
  ]}
];
