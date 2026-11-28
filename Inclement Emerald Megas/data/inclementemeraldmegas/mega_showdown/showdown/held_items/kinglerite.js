({
    name: "Kinglerite",
    spritenum: 1204,
    megaStone: { "Kingler": "Kingler-Mega" },
    itemUser: ["Kingler"],
    onTakeItem(item, source) {
        return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -1204,
    gen: 9,
    isNonstandard: "Future"
})