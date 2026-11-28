({
    name: "Butterfrenite",
    spritenum: 1202,
    megaStone: { "Butterfree": "Butterfree-Mega" },
    itemUser: ["Butterfree"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1202,
    gen: 9,
    isNonstandard: "Future"
})