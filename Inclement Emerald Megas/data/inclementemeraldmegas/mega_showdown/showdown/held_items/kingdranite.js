({
    name: "Kingdranite",
    spritenum: 1201,
    megaStone: { "Kingdra": "Kingdra-Mega" },
    itemUser: ["Kingdra"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1201,
    gen: 9,
    isNonstandard: "Future"
})