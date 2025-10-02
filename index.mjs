const deltas = [
    [2, 1],[1, 2],[-1, 2],[-2, 1],
    [-2,-1],[-1,-2],[1,-2],[2,-1],
];

const inBounds = ([x,y]) => x >= 0 && x < 8 && y >= 0 && y < 8;
const key      = ([x,y]) => `${x},${y}`;
const fromKey  = k => k.split(',').map(Number);

function neighbors([x,y]) {
    return deltas.map(([dx,dy]) => [x+dx, y+dy]).filter(inBounds);
}

export function knightMoves(start, end) {
    if (!inBounds(start) || !inBounds(end)) throw new Error("Off-board");
    if (key(start) === key(end)) return [start];

    const queue   = [start];
    const visited = new Set([key(start)]);
    const parent  = new Map();

    while (queue.length) {
        const cur = queue.shift();
        if (key(cur) === key(end)) {
            const pathKeys = [key(end)];
            while (pathKeys[pathKeys.length - 1] !== key(start)) {
                pathKeys.push(parent.get(pathKeys[pathKeys.length - 1]));
            }
            return pathKeys.reverse().map(fromKey);
        }

        for (const nxt of neighbors(cur)) {
            const k = key(nxt);
            if (!visited.has(k)) {
                visited.add(k);
                parent.set(k, key(cur));
                queue.push(nxt);
            }
        }
    }

    return [];
}

export function printKnightMoves(start, end) {
    const path = knightMoves(start, end);
    console.log(`> knightMoves([${start[0]},${start[1]}],[${end[0]},${end[1]}])`);
    console.log(`=> You made it in ${path.length - 1} moves!  Here's your path:`);
    for (const [x, y] of path) console.log(`  [${x},${y}]`);
}


printKnightMoves([3,3],[4,3]);