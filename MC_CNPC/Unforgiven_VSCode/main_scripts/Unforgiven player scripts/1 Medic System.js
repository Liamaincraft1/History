function logout (e) {
  e.player.storeddata.put("loggedOut", 1)
}
function init (e) {
  e.player.storeddata.put("Skills", "-.........-.........-.........-.........-.........-.........-.........-.........-.........-.........|.........-N........-")
  e.player.storeddata.put("unsPoints", 50)
  e.player.timers.forceStart(10, 100, true)
  e.player.timers.forceStart(1, 20, true)
  e.player.timers.forceStart(8, 2, false)
  if (!e.player.storeddata.has("loggedOut")) {
  return
  }
  if (e.player.storeddata.get("loggedOut") == 1){
    e.player.storeddata.put("loggedOut", 0)
    return
  }
}
function timer (e) {
  var data = e.player.storeddata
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
  if (e.player.getGamemode() == 1 || e.player.getGamemode() == 3) {
    return
  }
  if (e.id == 1) {
    var eRegen = 0
    if (e.player.isSneaking()) {eRegen = 0.5}
    if (e.player.isSprinting()) {eRegen = -1}
      data.put("Endurance", Endurance + 1 + eRegen)
    if (Endurance <= 100) {
      data.put("Hunger", Hunger - 1/120)
    }
    if (Endurance >= 90 && 100 > Endurance) {
      data.put("Hunger", Hunger - 1/60)
    }
    if (Endurance >= 75 && 90 > Endurance) {
      data.put("Hunger", Hunger - 1/45)
      e.player.addPotionEffect(4, 5, 0, true)
    }
    if (Endurance >= 50 && 75 > Endurance) {
      data.put("Hunger", Hunger - 1/30)
      e.player.addPotionEffect(4, 5, 1, true)
    }
    if (Endurance >= 0 && 50 > Endurance) {
      data.put("Hunger", Hunger - 1/15)
      e.player.addPotionEffect(2, 5, 2, true)
      e.player.addPotionEffect(4, 5, 3, true)
      data.put("Endurance", Endurance + 1)
    }
        //Natural Regen + Hunger
    e.player.setHunger(Hunger + 0.9)
    if (e.player.getHealth() > 2 && e.player.getHealth() < e.player.getMaxHealth()) {
      if (Hunger >= 18) {
        e.player.setHealth(e.player.getHealth() + 1/4)
        data.put("Hunger", Hunger - 1/8)
      }
      if (Hunger >= 10) {
        e.player.setHealth(e.player.getHealth() + 1/10)
        data.put("Hunger", Hunger - 1/25)
      }
      if (Hunger >= 4 && 10 > Hunger) {
        e.player.setHealth(e.player.getHealth() + 1/20)
        data.put("Hunger", Hunger - 1/60)
      }
      if (4 > Hunger) {
        e.player.setHealth(e.player.getHealth() - 1/5)
        data.put("Hunger", Hunger + 1/5)
        data.put("dInternal", dInternal + 1/50)
      }
      if (e.player.getHealth > e.player.getMaxHealth()) {
        e.player.setHealth(e.player.getMaxHealth())
      }
    }

        //Affliction management
    if (dInternal > 0 || Bloodloss > 0) {
      e.player.setMaxHealth(100 - dInternal - Bloodloss/3)
    }
    if (dInternal > 0) {
      if (dInternal > 10) {e.player.setHealth(e.player.getHealth() - dInternal/200)}
    }
    if (Bloodloss > 0) {
      if (Bloodloss > 10) {e.player.setHealth(e.player.getHealth() - Bloodloss/200)}
      data.put("dInternal", dInternal + Bloodloss/200)
    }
    if (Artery > 0) {
      data.put("Bloodloss", Bloodloss + Artery/3)
      e.player.setHealth(e.player.getHealth() - Artery/5)
      data.put("Artery", Artery + 0.05)
    }
    if (bInternal > 0) {
      data.put("Bloodloss", Bloodloss + bInternal/80)
      e.player.setHealth(e.player.getHealth() - bInternal/40)
      data.put("dInternal", dInternal - bInternal/200)
    }
    if (Bleeding > 0) {
      data.put("Bloodloss", Bloodloss + Bleeding/10)
      e.player.setHealth(e.player.getHealth() - Bleeding/20)
      data.put("Bleeding", Bleeding - 0.05)
    }
    if (Bandaged > 0) {
      if (Bleeding > 0.5) {
        data.put("Bleeding", Bleeding - Bandaged/2)
      }
      else {
        data.put("Bleeding", 0)
      }
      data.put("Bandaged", Bandaged - 0.5)
    }

        //Cap scripts
    if (dInternal > 100) {data.put("dInternal", 100)}
    if (dInternal < 0) {data.put("dInternal", 0)}
    if (Bloodloss > 100) {data.put("Bloodloss", 100)}
    if (Bloodloss < 0) {data.put("Bloodloss", 0)}
    if (Radiation > 100) {data.put("Radiation", 100)}
    if (Radiation < 0) {data.put("Radiation", 0)}
    if (aRadiation > 100) {data.put("aRadiation", 100)}
    if (aRadiation < 0) {data.put("aRadiation", 0)}
    if (Nausea > 100) {data.put("Nausea", 100)}
    if (Nausea < 0) {data.put("Nausea", 0)}
    if (Artery < 0) {data.put("Artery", 0)}
    if (bInternal < 0) {data.put("bInternal", 0)}
    if (Bleeding < 0) {data.put("Bleeding", 0)}
    if (Bandaged < 0) {data.put("Bandaged", 0)}
    if (Bodies < 0) {data.put("Bodies", 0)}
    if (Hunger < 0) {data.put("Hunger", 0)}
    if (Sufforin > 100) {data.put("Sufforin", 100)}
    if (Sufforin < 0) {data.put("Sufforin", 0)}
    if (Endurance > 120) {data.put("Endurance", 120)}
    if (Endurance < 0) {data.put("Endurance", 0)}
  }
  if (e.id == 10) {
    if (Bodies > 0) {
      data.put("dInternal", dInternal + Bodies/500)
    }
    if (Infection > 0) {
      data.put("Infection", Infection + 1)
      if (Infection >= 10 && 25 > Infection) {
        data.put("Hunger", Hunger - 0.3)
        data.put("Nausea", Nausea + 0.1)
      }
      if (Infection >= 25 && 50 > Infection) {
        data.put("Hunger", Hunger - 0.6)
        e.player.setHealth(e.player.getHealth() - 0.2)
        data.put("dInternal", dInternal + 0.1)
        data.put("Nausea", Nausea + 0.2)
      }
      if (Infection >= 50 && 75 > Infection) {
        data.put("Hunger", Hunger - 1)
        e.player.setHealth(e.player.getHealth() - 0.5)
        data.put("dInternal", dInternal + 0.5)
        data.put("Nausea", Nausea + 0.5)
        if (Math.random() <= 0.2) {
          var zMsg = ["§7You start feeling similar symptoms to Cotard's Syndrome.", "§7The scent of a decaying corpse fills your nostrils.", "§7Something feels wrong.. You get more and more agitated and agressive as time goes on."]
          var zPicked = Math.round(Math.random() * (zMsg.length - 1))
          e.player.message(zMsg[zPicked])
        }
      }
      if (Infection >= 100) {
        e.player.kill()
      }
    }
    if (Radiation > 0) {
      data.put("Radiation", Radiation - 1/120)
      if (Radiation >= 1 && 5 > Radiation) {
        data.put("Radiation", Radiation - 1/60)
        data.put("Nausea", Nausea + 1/10)
      }
      if (Radiation >= 5 && 15 > Radiation) {
        data.put("Radiation", Radiation - 1/30)
        data.put("Nausea", Nausea + 1/6)
        e.player.setHealth(e.player.getHealth() - 1/30)
      }
      if (Radiation >= 15 && 40 > Radiation) {
        data.put("Radiation", Radiation - 1/20)
        data.put("Nausea", Nausea + 1/4)
        data.put("dInternal", dInternal + 1/60)
        data.put("bInternal", bInternal + 1/60)
        e.player.setHealth(e.player.getHealth() - 1/20)
      }
      if (Radiation >= 40 && 90 > Radiation) {
        data.put("Radiation", Radiation - 1/15)
        data.put("Nausea", Nausea + 1/2)
        data.put("dInternal", dInternal + 1/30)
        data.put("bInternal", bInternal + 1/30)
        e.player.setHealth(e.player.getHealth() - 1/10)
      }
      if (Radiation >= 90 && 100 > Radiation) {
        data.put("Radiation", Radiation - 1/5)
        data.put("Nausea", Nausea + 1)
        data.put("dInternal", dInternal + 1/10)
        data.put("bInternal", bInternal + 1/10)
        data.put("Infection", Infection + 2)
        e.player.setHealth(e.player.getHealth() - 1/5)
      }
    }
    if (aRadiation > 0) {
      data.put("Endurance", Endurance - aRadiation/200)
      data.put("aRadiation", aRadiation - 1/10)
      if (Radiation > 0) {
        data.put("aRadiation", aRadiation - 1/5)
        data.put("Radiation", Radiation - 1/2)
      }
    }
    if (Nausea == 0 && Math.random <= 0.025) {
      data.put("Nausea", Nausea + 5)
    }
    if (Nausea > 0) {
      var angle = e.player.getRotation()
      var dx = -Math.sin(angle*Math.PI/180) *1
      var dz = Math.cos(angle*Math.PI/180) *1
      data.put("Nausea", Nausea - 1/10)
      if (Nausea >= 0 && 10 > Nausea && Math.random() <= 0.1) {
        e.player.message("You feel anuseosuae!!!!")
      }
      if (Nausea >= 10 && 30 > Nausea && Math.random() <= 0.04) {
        data.put("Nausea", Nausea - 3)
        data.put("Hunger", Hunger - 2)
        e.player.addPotionEffect(8, 5, 0, false)
        var bX = e.player.x + dx*0.25, bY = e.player.y + 0.9, bZ = e.player.z + dz*0.25
        e.API.executeCommand(e.player.getWorld(), "particle falling_spore_blossom " + bX + " " + bY + " " + bZ + " 0.05 0.1 0.05 0 6 normal @a")
        e.player.timers.forceStart(411, 40, false)
      }
      if (Nausea >= 30 && 60 > Nausea && Math.random() <= 0.08) {
        data.put("Nausea", Nausea - 3)
        data.put("Hunger", Hunger - 4)
        e.player.setHealth(e.player.getHealth() - 1)
        e.player.addPotionEffect(8, 8, 0, false)
        e.player.addPotionEffect(2, 2, 2, true)
        var bX = e.player.x + dx*0.3, bY = e.player.y + 0.9, bZ = e.player.z + dz*0.3
        e.API.executeCommand(e.player.getWorld(), "particle falling_spore_blossom " + bX + " " + bY + " " + bZ + " 0.07 0.25 0.07 0 15 normal @a")
      }
      if (Nausea >= 60 && 90 > Nausea && Math.random() <= 0.15) {
        data.put("Nausea", Nausea - 3)
        data.put("Hunger", Hunger - 4)
        e.player.setHealth(e.player.getHealth() - 3)
        data.put("Bloodloss", Bloodloss + 3)
        e.player.addPotionEffect(8, 6, 0, false)
        e.player.addPotionEffect(2, 40, 4, true)
        var bX = e.player.x + dx*0.4, bY = e.player.y + 0.9, bZ = e.player.z + dz*0.4
        e.API.executeCommand(e.player.getWorld(), "particle falling_honey " + bX + " " + bY + " " + bZ + " 0.1 0.25 0.1 0 40 normal @a")
      }
      if (Nausea >= 90 && 100 > Nausea && Math.random() <= 0.2) {
        data.put("Nausea", Nausea - 3)
        data.put("Hunger", Hunger - 5)
        e.player.setHealth(e.player.getHealth() - 5)
        data.put("Bloodloss", Bloodloss + 6)
        e.player.addPotionEffect(8, 15, 0, false)
        e.player.addPotionEffect(2, 2, 4, true)
      }
    }
  }
    if (Sufforin > 0) {
      data.put("Sufforin", Sufforin + 1/5)
      if (Sufforin >= 30 && 50 > Sufforin && Math.random() <= 0.1) {
        e.player.addPotionEffect(15, 3, 0, false)
      }
      if (Sufforin >= 50 && 70 > Sufforin && Math.random() <= 0.2) {
        data.put("dInternal", dInternal + 1)
        data.put("Sufforin", Sufforin + 2)
        e.player.addPotionEffect(15, 5, 0, false)
      }
      if (Sufforin >= 70 && 90 > Sufforin && Math.random() <= 0.3) {
        data.put("dInternal", dInternal + 1)
        data.put("Nausea", Nausea + 2)
        data.put("Sufforin", Sufforin + 2)
        e.player.addPotionEffect(15, 5, 0, false)
      }
      if (Sufforin >= 90 && 100 > Sufforin && Math.random() <= 0.4) {
        data.put("dInternal", dInternal + 3)
        data.put("Nausea", Nausea + 5)
        data.put("Infection", 0)
        e.player.addPotionEffect(15, 5, 0, false)
      }
    }
  if (e.id == 8) {
    medReset(e)
  }
}
function login (e) {
  var data = e.player.storeddata
  if (data.get("sLevel") == null) {
    medReset(e)
    //skil
    data.put("sLevel", 1)
    data.put("sXP", 0)
    data.put("unsPoints", 0)
  }
}
function damaged (e) {
  if (e.player.getGamemode() == 1) {
    e.setCanceled(true)
  }
}
function medReset (e) {
  var data = e.player.storeddata
  data.put("Infection", 0)
  data.put("dInternal", 0)
  data.put("Radiation", 0)
  data.put("aRadiation", 0)
  data.put("Nausea", 0)
  data.put("Bloodloss", 0)
  data.put("Artery", 0)
  data.put("bInternal", 0)
  data.put("Bleeding", 0)
  data.put("Bandaged", 0)
  data.put("Bodies", 0)
  data.put("Sufforin", 0)
  data.put("Endurance", 100)
  data.put("Hunger", 15)
        //Armor
  data.put("%Infection", 0)
  data.put("%dInternal", 0)
  data.put("%Radiation", 0)
  data.put("%Nausea", 0)
  data.put("%Bloodloss", 0)
  data.put("%Artery", 0)
  data.put("%bInternal", 0)
  data.put("%Bleeding", 0)
  data.put("%Bodies", 0)
  data.put("%Blunt", 1)
  data.put("%Pierce", 1)
  data.put("%Gunshot", 1)
  data.put("%Damage", 1)
  e.player.setMaxHealth(100)
  e.player.setHealth(100)
  e.player.timers.stop(500)
  e.player.timers.stop(1000)
}
