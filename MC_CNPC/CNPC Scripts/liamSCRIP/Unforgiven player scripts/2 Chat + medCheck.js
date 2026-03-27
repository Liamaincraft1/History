function chat (e) {
    e.setCanceled(true)
    var arg = e.message.split(" ")
    if (e.message[0] == "!") {
      e.setCanceled(true)
    }
    if (arg[0].toLowerCase() == "!help") {
      e.player.message("§b!medcheck [Player] to check a player's vital signs that is within 2 blocks.")
      e.player.message("§b!guide [med, melee, gun] to okreg")
    }
    if (arg[0].toLowerCase() == "!medcheck" || arg[0].toLowerCase() == "!med") {
      var Player = e.player.world.getAllPlayers()
      for (var i = 0; i < Player.length; i++) {
        if (Player[i].getDisplayName() == arg[1] && !e.player.timers.has(500)) {
          medCheck(e, Player[i])
        }
      }
    }
    if (arg[0].toLowerCase() == "!level") {
      e.player.message("§9§lLevel: " + e.player.storeddata.get("sLevel"))
      e.player.message("§9§lExp: " + e.player.storeddata.get("sXP"))
    }
    if (arg[0].toLowerCase() == "!guide" && arg[1] != null) {
      if (arg[1].toLowerCase() == "med") {
        e.player.message("§6This server uses an advanced medical system, and this guide will try to explain the basics.")
        e.player.message("")
        e.player.message("§cYou can open your Health Panel by pressing F6 or typing !medCheck [username], which will pop up a window that will show you all of your injuries. Those are called Afflictions, and each one has its own cause, effects, and cure, which you will learn from common sense, other players, or experience.")
        e.player.message("")
        e.player.message("§cYou can use medical items by sneaking and right clicking. This will start a cooldown for which you won't be able to use any more food and healing, and its length varies on the item used. You can also use those items on other players to do good or bad, by hitting the target if it is sneaking.")
      }
      if (arg[1].toLowerCase() == "gun") {
        e.player.message("§6Guns Mhm")
        e.player.message("")
      }
    }
  
              //Proximity Chat
    var chatRange = 0
    if (e.message[0] != "!") {chatRange = 50000}
    if (arg[0].toLowerCase() == "!y") {chatRange = 100}
    if (arg[0].toLowerCase() == "!w") {chatRange = 20}
    if (arg[0].toLowerCase() == "!all") {chatRange = 1000000}
    if (chatRange != 0) {
      var toHit = e.player.world.getNearbyEntities(e.player.getPos(), chatRange, 1)
      for (var i = 0; i < toHit.length; i++) {
        var data = toHit[i].storeddata
        var msg = e.message
        var dist = Math.round(e.player.pos.distanceTo(toHit[i].getPos()))
        if (chatRange == 20 && dist < 10) {
          toHit[i].message("<"+e.player.getDisplayName()+"> §7" + msg.substring(3, msg.length))
        }
        if (chatRange == 20 && dist > 10) {
          toHit[i].message(e.player.getDisplayName()+"§7 whispered nearby.")
        }
        if (chatRange == 50000) {
          toHit[i].message("<"+e.player.getDisplayName()+"> " + msg)
        }
        if (chatRange == 100) {
          toHit[i].message("<"+e.player.getDisplayName()+"> §c" + msg.substring(3, msg.length).toUpperCase())
        }
        if (chatRange == 1000000) {
          toHit[i].message("<"+e.player.getDisplayName()+"> §9" + msg.substring(5, msg.length))
        }
      }
    }
  }
  function keyPressed (e) {
    if (!e.player.timers.has(20) && e.key == 295) {
      medCheck(e, e.player)
      e.player.timers.forceStart(20, 40, false)
    }
  }
  function medCheck (e, T) {
    var P = e.player
    var data = T.storeddata
    var Scanner = false
    var medRange = 2
  
              //Med Show bullshit thing
    if (e.player.getArmor(3).getDisplayName() == "Health Scanner") {Scanner = true, medRange = 10}
    if (P.pos.distanceTo(T.getPos()) <= medRange) {
      var Infection = data.get("Infection")
      var dInternal = data.get("dInternal")
      var Radiation = data.get("Radiation")
      var aRadiation = data.get("aRadiation")
      var Nausea = data.get("Nausea")
      var Bloodloss = data.get("Bloodloss")
      var Artery = data.get("Artery")
      var bInternal = data.get("bInternal")
      var Bleeding = data.get("Bleeding")
      var Bandaged = data.get("Bandaged")
      var Bodies = data.get("Bodies")
      var Sufforin = data.get("Sufforin")
      var Endurance = data.get("Endurance")
      var Hunger = data.get("Hunger")
      T.message(P.getDisplayName() + " has checked your vital signs.")
      P.message("§f§l " + T.getDisplayName())
      P.message("§c§l " + Math.round(T.getHealth()) + " Health")
  
              //GUI
      var demoTexture = "minecraft:textures/gui/demo_background.png"
      var gui = e.API.createCustomGui(1, 256, 256, false, e.player)
      gui.addTexturedRect(1, demoTexture, 0, 0, 256, 256, 0, 0) //Background
  //gui.addTexturedButton(3, "This is a button", 0, 0, 256, 256, demoTexture, 0, 180)
      if (Infection > 60 && Scanner == false) {
        gui.addLabel(11, "§2§l " + Math.round(Infection) + "% Infection", 5, 10, 15, 15)}
      if (Infection > 50 && Scanner == true) {
        gui.addLabel(11, "§2§l " + Math.round(Infection) + "% Infection", 5, 10, 15, 15)}
      if (dInternal > 10 && Scanner == false) {
        gui.addLabel(12, "§6§l " + Math.round(dInternal) + "% Internal Damage", 130, 10, 15, 15)}
      if (dInternal > 1 && Scanner == true) {
        gui.addLabel(12, "§6§l " + Math.round(dInternal) + "% Internal Damage", 130, 10, 15, 15)}
      if (Radiation > 1 && Scanner == true) {
        gui.addLabel(13, "§2§l " + Math.round(Radiation) + "% Radiation", 5, 30, 15, 15)}
      if (aRadiation > 1 && Scanner == true) {
        gui.addLabel(14, "§7 " + Math.round(aRadiation) + "% AntiRad", 5, 40, 15, 15)}
      if (Nausea > 0 && Scanner == false) {
        gui.addLabel(15, "§a§l " + afflictionStage(e, "Nausea", Nausea), 5, 50, 15, 15)}
      if (Nausea > 0 && Scanner == true) {
        gui.addLabel(15, "§a§l " + Math.round(Nausea) + "% Nausea", 5, 50, 15, 15)}
      if (Bloodloss > 10 && Scanner == false) {
        gui.addLabel(16, "§c§l " + Math.round(Bloodloss) + "% Bloodloss", 130, 20, 15, 15)}
      if (Bloodloss > 0.5 && Scanner == true) {
        gui.addLabel(16, "§c§l " + Math.round(Bloodloss) + "% Bloodloss", 130, 20, 15, 15)}
      if (Artery > 0) {
        gui.addLabel(17, "§4 " + Artery.toFixed(1) + " Artery Bleeding", 130, 30, 15, 15)}
      if (bInternal > 3 && Scanner == false) {
        gui.addLabel(18, "§5 " + bInternal.toFixed(1) + " Internal Bleeding", 130, 40, 15, 15)}
      if (bInternal > 1 && Scanner == true) {
        gui.addLabel(18, "§5 " + bInternal.toFixed(1) + " Internal Bleeding", 130, 40, 15, 15)}
      if (Bleeding > 0.2) {gui.addLabel(19, "§c " + Bleeding.toFixed(1) + " Bleeding", 130, 50, 50, 15).setHoverText(medHover(e, "Bleeding", Bleeding))}
      if (Bodies > 1) {
        gui.addLabel(20, "§7 " + Bodies.toFixed(1) + " Foreign Bodies", 130, 60, 50, 15)}
  
      e.player.showCustomGui(gui)
      if (Sufforin > 40 && Scanner == false) {P.message("§9§l " + afflictionStage(e, "Sufforin", Sufforin))}
      if (Sufforin > 30 && Scanner == true) {P.message("§9§l " + Math.round(Sufforin) + " %Sufforin Poisoning")}
    P.message("§9§n " + afflictionStage(e, "Endurance", Endurance))
    P.message("§6§n " + afflictionStage(e, "Hunger", Hunger))
    }
  }
  function afflictionStage(e, affliction, strength) {
    if (affliction == "Infection") {
      if (strength >= 60 && 85 > strength) {return "Stage 3"}
      if (strength >= 85) {return "Stage 4"}
    }
    if (affliction == "Nausea") {
      if (strength > 0 && 10 > strength) {return "Nauseous"}
      if (strength >= 10 && 30 > strength) {return "Light Vomiting"}
      if (strength >= 30 && 60 > strength) {return "Vomiting"}
      if (strength >= 60 && 90 > strength) {return "Vomiting Blood"}
      if (strength >= 90) {return "Projectile Blood Vomiting"}
    }
    if (affliction == "Hunger") {
      if (strength >= 24 && 100 > strength) {return "Burst already lmao"}
      if (strength >= 20 && 24 > strength) {return "Full to Bursting"}
      if (strength >= 18 && 20 > strength) {return "Well Fed"}
      if (strength >= 14 && 18 > strength) {return "Pekish"}
      if (strength >= 10 && 14 > strength) {return "Hungry"}
      if (strength >= 4 && 10 > strength) {return "Very Hungry"}
      if (strength >= 0 && 4 > strength) {return "Starving"}
    }
    if (affliction == "Endurance") {
      if (strength >= 100) {return "Normal Breathing"}
      if (strength >= 90 && 100 > strength) {return "Slight Exhaustion"}
      if (strength >= 75 && 90 > strength) {return "Heavy Breathing"}
      if (strength >= 50 && 75 > strength) {return "Out of Breath"}
      if (50 > strength) {return "Extreme Exhaustion"}
    }
    if (affliction == "Sufforin") {
      if (strength > 40 && 50 > strength) {return "Blurry Vision"}
      if (strength >= 50 && 70 > strength) {return "Sufforin Stage 1"}
      if (strength >= 70 && 90 > strength) {return "Sufforin Stage 2"}
      if (strength >= 90) {return "Sufforin Stage 3"}
    }
  }
  function medHover(e, affliction, strength) {
    if (affliction == "Infection") {
      if (strength >= 60 && 85 > strength) {return "Stage 3"}
      if (strength >= 85) {return "Stage 4"}
    }
    if (affliction == "Nausea") {
      if (strength > 0 && 10 > strength) {return "Nauseous"}
      if (strength >= 10 && 30 > strength) {return "Light Vomiting"}
      if (strength >= 30 && 60 > strength) {return "Vomiting"}
      if (strength >= 60 && 90 > strength) {return "Vomiting Blood"}
      if (strength >= 90) {return "Projectile Blood Vomiting"}
    }
    if (affliction == "Artery") {
      if (strength > 0 && 0.5 > strength) {return "The bleeding is so minor it will without intervention."}
      if (strength >= 0.5 && 2.5 > strength) {return "Minor Bleeding"}
      if (strength >= 2.5 && 10 > strength) {return "Major Bleeding"}
      if (strength >= 10 && 25 > strength) {return "Critical Hemorrhage"}
      if (strength >= 25 && 50 > strength) {return "Terminal Bleeding. Death is imminent."}
    }
    if (affliction == "Bleeding") {
      if (strength > 0 && 0.5 > strength) {return "The bleeding is so minor it will without intervention."}
      if (strength >= 0.5 && 2.5 > strength) {return "Minor Bleeding"}
      if (strength >= 2.5 && 10 > strength) {return "Major Bleeding"}
      if (strength >= 10 && 25 > strength) {return "Critical Hemorrhage"}
      if (strength >= 25 && 50 > strength) {return "Terminal Bleeding. Death is imminent."}
    }
    if (affliction == "Endurance") {
      if (strength >= 100) {return "Normal Breathing"}
      if (strength >= 90 && 100 > strength) {return "Slight Exhaustion"}
      if (strength >= 75 && 90 > strength) {return "Heavy Breathing"}
      if (strength >= 50 && 75 > strength) {return "Out of Breath"}
      if (50 > strength) {return "Extreme Exhaustion"}
    }
    if (affliction == "Sufforin") {
      if (strength > 40 && 50 > strength) {return "Blurry Vision"}
      if (strength >= 50 && 70 > strength) {return "Sufforin Stage 1"}
      if (strength >= 70 && 90 > strength) {return "Sufforin Stage 2"}
      if (strength >= 90) {return "Sufforin Stage 3"}
    }
  }