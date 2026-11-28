{
	onModifyMove(move) {
    if (move.flags && move.flags['punch']) {
      move.overrideDefensiveStat = 'spd';
    }
  },
  onBasePowerPriority: 23,
  onBasePower(basePower, attacker, defender, move) {
    if (move.flags['punch']) {
      this.debug('Power Fists boost');
      return this.chainModify([4915, 4096]);
    }
  },
  flags: {},
  name: "Power Fists",
  rating: 3.5,
  num: -1401
}