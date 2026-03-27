function charAt(string, index, char) {
    return string.substring(0, index) + char + string.substring(index + 1)
}
function keyPressed (e) {
  if (e.key == 321) {
    e.player.setGamemode(1)
  }
  if (e.key == 322) {
    e.player.setGamemode(2)
  }
  if (e.key == 323) {
    e.player.setPosition(10050, 120, 10050)
  }
  if (e.key == 324) {
    e.player.setPosition(317, 56, 17)
  }
}