({
    name: "Machampite",
    spritenum: 1203,
    megaStone: { "Machamp": "Machamp-Mega" },
    itemUser: ["Machamp"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1203,
    gen: 9,
    isNonstandard: "Future"
})