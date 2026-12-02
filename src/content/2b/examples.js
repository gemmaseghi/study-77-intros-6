
// min_cells includes the start and destination. Update it when changing the grid.
export default [
  {
    id: 'example_1',
    image: 'examples/example_1_2b.png',
    start: [1, 0],
    end: [2, 3],
    min_cells: 5,
    maze: [
      ['white', 'white',  'yellow', 'white'],
      ['red',   'purple', 'white',  'white'],
      ['blue',  'yellow', 'white',  'green'],
      ['white', 'white',  'purple', 'orange']
    ]
  },
  {
    id: 'example_2',
    image: 'examples/example_2_2b.png',
    start: [0, 2],
    end: [3, 2],
    min_cells: 4,
    maze: [
      ['yellow', 'white',  'red',    'white'],
      ['white',  'purple', 'yellow', 'white'],
      ['blue',   'orange', 'blue',   'white'],
      ['white',  'white',  'green',  'purple']
    ]
  }
];