// min_cells includes the start and destination. 
export default [
  {
    id: 'example_1',
    image: 'examples/example_1_1a_1b.png',
    start: [0, 0],
    end: [2, 3],
    min_cells: 6,
    maze: [
      ['red',    'white',  'orange', 'white'],
      ['white',  'orange', 'white',  'yellow'],
      ['white',  'blue',   'white',  'green'],
      ['purple', 'yellow', 'white',  'blue']
    ]
  },
  {
    id: 'example_2',
    image: 'examples/example_2_1a_1b.png',
    start: [3, 1],
    end: [0, 2],
    min_cells: 5,
    maze: [
      ['white',  'blue',   'green',  'white'],
      ['purple', 'orange', 'white',  'yellow'],
      ['white',  'white',  'purple', 'white'],
      ['orange', 'red',    'white',  'blue']
    ]
  }
];
