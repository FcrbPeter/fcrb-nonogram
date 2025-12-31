import type { Level } from './engine';

function parse(map: string[]): boolean[][] {
    return map.map(row => row.split('').map(char => char !== '.'));
}

export const levels: Level[] = [
    {
        id: '1',
        name: '愛心',
        width: 5,
        height: 5,
        solution: parse([
            ".X.X.",
            "XXXXX",
            "XXXXX",
            ".XXX.",
            "..X.."
        ])
    },
    {
        id: '2',
        name: '笑臉',
        width: 5,
        height: 5,
        solution: parse([
            ".X.X.",
            ".X.X.",
            ".....",
            "X...X",
            ".XXX."
        ])
    },
    {
        id: '3',
        name: '聖誕樹',
        width: 5,
        height: 5,
        solution: parse([
            "..X..",
            ".XXX.",
            "XXXXX",
            "..X..",
            "..X.."
        ])
    },
    {
        id: '4',
        name: '房子',
        width: 5,
        height: 5,
        solution: parse([
            "..X..",
            ".XXX.",
            "XXXXX",
            "X.X.X",
            "XXXXX"
        ])
    },
    {
        id: '5',
        name: '小鴨',
        width: 10,
        height: 10,
        solution: parse([
            "........XX",
            ".......X.X",
            "......X..X",
            "......XXXX",
            ".XXXXX...X",
            "X.........X",
            "X.........X",
            ".X.......X",
            "..XXXXXXX.",
            ".........."
        ])
    },
    {
        id: '6',
        name: '帆船',
        width: 10,
        height: 10,
        solution: parse([
            "....X.....",
            "...XX.....",
            "..X.X.....",
            "....X.....",
            "....X.....",
            "XX..X...XX",
            ".XXXXXXXX.",
            "..XXXXXX..",
            "...XXXX...",
            ".........."
        ])
    },
    {
        id: '7',
        name: '太空侵略者',
        width: 10,
        height: 10,
        solution: parse([
            "..X.....X.",
            "...X...X..",
            "..XXXXXXX.",
            ".XX.XXX.XX",
            "XXXXXXXXXX",
            "X.XXXXXXXX",
            "X.X....X.X",
            "..X....X..",
            "..........",
            ".........."
        ])
    },
    {
        id: '8',
        name: '馬克杯',
        width: 10,
        height: 10,
        solution: parse([
            ".XXXXX....",
            ".X...X....",
            ".X...X.XXX",
            ".X...X.X.X",
            ".X...XXX.X",
            ".X...X...X",
            ".XXXXX.XXX",
            "..........",
            "..........",
            ".........."
        ])
    },
    {
        id: '9',
        name: '鑽石',
        width: 10,
        height: 10,
        solution: parse([
            "....X.....",
            "...XXX....",
            "..XXXXX...",
            ".XXXXXXX..",
            "XXXXXXXXX.",
            ".XXXXXXX..",
            "..XXXXX...",
            "...XXX....",
            "....X.....",
            ".........."
        ])
    },
    {
        id: '10',
        name: '貓臉',
        width: 10,
        height: 10,
        solution: parse([
            "X.......X",
            "XX.....XX",
            "XXX...XXX",
            "XXXXXXXXX",
            "X.XXXXX.X",
            "X.XXXXX.X",
            "XX.XXX.XX",
            ".XXXXXXX.",
            "..XXXXX..",
            "........."
        ].map(l => l.padEnd(10, '.'))) // padding safety
    },
];
