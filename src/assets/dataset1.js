const items = [];

for (let i = 0; i < 10000; i++) {
    items.push({ id: `ID-${i + 1}`, value: `${i + 1}-value` });
}

export default items;