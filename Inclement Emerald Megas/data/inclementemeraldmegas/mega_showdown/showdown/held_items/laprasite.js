({
    name: "Laprasite",
    spritenum: 1206,
    megaStone: { "Lapras": "Lapras-Mega" },
    itemUser: ["Lapras"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1206,
    gen: 9,
    isNonstandard: "Future"
})