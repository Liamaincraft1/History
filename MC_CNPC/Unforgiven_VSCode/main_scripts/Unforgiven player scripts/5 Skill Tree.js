var background = "minecraft:textures/gui/demo_background.png"
function keyPressed(e) {
  if (e.key == 296) {
            //Tree Menu
    var gui = e.API.createCustomGui(1, 256, 256, false, e.player)
    var data = e.player.storeddata
    gui.addTexturedRect(1, background, 0, 0, 250, 128, 0, 0) //Background
    gui.addLabel(2, "§9§lSkill Tree", 95, 10, 10, 10)
    gui.addButton(11, "§c§lMelee", 25, 25, 50, 25)
    gui.addButton(12, "§e§lRanged", 100, 25, 50, 25)
    gui.addButton(13, "§a§lVitality", 175, 25, 50, 25)
    gui.addButton(14, "§b§lAgility", 50, 60, 50, 25)
    gui.addButton(15, "§lSurvivor", 150, 60, 50, 25)
    gui.addLabel(3, "§eUnspent Points: " + data.get("unsPoints"), 25, 100, 10, 10)
    gui.addLabel(4, "§9Level: " + data.get("sLevel"), 175, 100, 10, 10)
    e.player.showCustomGui(gui)
  }
}
function customGuiButton(e) {
  var gui = e.API.createCustomGui(1, 256, 256, false, e.player)
  var data = e.player.storeddata
            //Melee
  if (e.buttonId == 11) {
    gui.addTexturedRect(2, background, 0, -40, 250, 250, 0, 0)
    gui.addTexturedRect(1, background, 0, 125, 250, 250, 0, 0)
    gui.addButton(111, isRed(e, 111)+"Unarmed I", 25, -15, 65, 25).setHoverText("§c+10% Fist Damage")
    gui.addButton(112, "Unarmed II", 25, 20, 65, 25).setHoverText("§cIncreases punching damage by 20%")
    gui.addButton(113, "Unarmed III", 25, 60, 65, 25).setHoverText("§cIncreases punching damage by 30%")
    gui.addButton(121, "Bludgeon I", 100, -15, 65, 25).setHoverText("§cIncreases blunt damage by 5%")
    gui.addButton(122, "Bludgeon II", 100, 20, 65, 25).setHoverText("§cIncreases blunt damage by 10%")
    gui.addButton(123, "Bludgeon III", 100, 60, 65, 25).setHoverText("§cIncreases blunt damage by 15%")
    e.player.showCustomGui(gui)
  }
  if (e.buttonId == 111 && data.get("Skills")[111] == "N" && data.get("unsPoints") > 0) {
    e.player.message("Unarmed I has been granted to you!!!! (ffake=")
    data.put("Skills", (changeSkill(e, 111, "Y")))
  }
}
function changeSkill(e, id, char) {
    var string = e.player.storeddata.get("Skills")
    return string.substring(0, id) + char + string.substring(id + 1)
}
function isRed(e, id) {
  if (e.player.storeddata.get("Skills")[id] == "N") {return "§c"}
  if (e.player.storeddata.get("Skills")[id] == "Y") {return ""}
}