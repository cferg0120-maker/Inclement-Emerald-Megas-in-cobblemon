({
    name: "Miloticite",
    spritenum: 1205,
    megaStone: { "Milotic": "Milotic-Mega" },
    itemUser: ["Milotic"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1205,
    gen: 9,
    isNonstandard: "Future"
})