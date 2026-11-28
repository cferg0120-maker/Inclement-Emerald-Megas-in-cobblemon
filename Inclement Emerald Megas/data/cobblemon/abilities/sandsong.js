{
	    onModifyTypePriority: -1,
    onModifyType(move, pokemon) {
      if (move.flags["sound"] && !pokemon.volatiles["dynamax"]) {
        move.type = "Ground";
      }
    },
    flags: {},
    name: "Sand Song",
    rating: 2.5,
    num: -1403
}