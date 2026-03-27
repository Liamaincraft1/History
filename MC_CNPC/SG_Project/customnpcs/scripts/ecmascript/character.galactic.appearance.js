function galacticAppearance (e) {
  var data = e.player.storeddata
  var x = e.player.x, y = e.player.y, z = e.player.z
  data.put("gAngle", data.get("gAngle") + 5)
  var angle = data.get("gAngle")
      //Orbiting blue planet
  var dx = -Math.sin(angle * Math.PI / 180)
  var dz = Math.cos(angle * Math.PI / 180)
  var pX = x + dx*3
  var pY = y + 2
  var pZ = z + dz*3
  var bColor = Math.random()*0.5 + 0.2
  e.API.executeCommand(e.player.getWorld(), "/particle dust 0 0 "+bColor+" 2 "+pX+" "+pY+" "+pZ+" 0.15 0.15 0.15 0 10 force")

      //Orbiting little purple dots
  for (var i = 0; i < 6; i++) {
    angle = (data.get("gAngle")+i*30)*2
    //angle = data.get("gAngle")
    var dx = -Math.sin(angle * Math.PI / 180)
    var dz = Math.cos(angle * Math.PI / 180)
    var pX = x + dx*2
    var pY = y + 1
    var pZ = z + dz*2
    var bColor = Math.random()*0.3 + 0.4
    e.API.executeCommand(e.player.getWorld(), "/particle dust 0.4 0 "+bColor+" 1 "+pX+" "+(pY+i*0.5 - 1)+" "+pZ+" 0.05 0.05 0.05 0 5 force")
  }

      //Ambient particles
  if (Math.random() < 0.5) {e.API.executeCommand(e.player.getWorld(), "/particle dust 0.2 0 "+(bColor+0.2)+" 4 "+x+" "+(y+1)+" "+z+" 4 1 4 0 1 force")}

      //Dash particles
      if (GALACTICsSpeed > 1) {
        var pAmount = Math.round(2*GALACTICsSpeed)
        var pColor = Math.random()*0.5 + 0.5
        e.API.executeCommand(e.player.getWorld(), "/particle dust 0 "+pColor+" 1 3 "+x+" "+(y+1)+" "+z+" 0.25 0.25 0.25 0 "+pAmount+" force")
    }
  }