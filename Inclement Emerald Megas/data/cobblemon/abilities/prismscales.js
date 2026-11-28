{
	onSourceModifyDamage(damage, source, target, move) {
      if (move.category === "Special") {
        return this.chainModify(0.7);
      }
    },
    flags: { breakable: 1 },
    name: "Prism Scales",
    rating: 4,
    num: -1402
}