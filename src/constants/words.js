export const WORD_LISTS = {
    simple: [
        'blade', 'sharp', 'quick', 'fight', 'glow', 'dark', 'light', 'fire', 'ice', 'wind',
        'bolt', 'rush', 'dash', 'slash', 'hack', 'code', 'data', 'byte', 'core', 'base'
    ],
    medium: [
        'warrior', 'phantom', 'shadow', 'strike', 'combat', 'handle', 'system', 'binary',
        'matrix', 'vector', 'buffer', 'socket', 'thread', 'signal', 'cipher', 'packet'
    ],
    technical: [
        'javascript', 'algorithm', 'prototype', 'recursion', 'function', 'compiler',
        'variable', 'interface', 'asynchronous', 'framework', 'database', 'middleware'
    ],
    short: [
        'ace', 'bit', 'bot', 'cpu', 'dns', 'git', 'hub', 'key', 'low', 'net', 'ram', 'sql'
    ]
};

export const getRandomWord = (complexity = 'simple') => {
    const list = WORD_LISTS[complexity] || WORD_LISTS.simple;
    return list[Math.floor(Math.random() * list.length)];
};
