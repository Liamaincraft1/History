//Defense 0.8 means you will take 20% of the original damage.
var helmList = {
    "Air": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 1, "Pierce": 1, "Gunshot": 1},
    
    "Cap": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 0.5, "Pierce": 0.5, "Gunshot": 0.5},
    }
    var chestList = {
    "Air": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 1, "Pierce": 1, "Gunshot": 1},
    
    "T-Shirt": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 0.5, "Pierce": 0.5, "Gunshot": 0.5},
    }
    var legList = {
    "Air": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 1, "Pierce": 1, "Gunshot": 1},
    
    "Pantaloon": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 0.5, "Pierce": 0.5, "Gunshot": 0.5},
    }
    var bootList = {
    "Air": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 1, "Pierce": 1, "Gunshot": 1},
    
    "Shoes": { "Infection": 1, "dInternal": 1, "Radiation": 1, "Artery": 1, "bInternal": 1, "Bleeding": 1,
    "Blunt": 0.5, "Pierce": 0.5, "Gunshot": 0.5},
    }
    function timer(e) {
      var data = e.player.storeddata
      if (e.id == 10) {
                //Gets stats
        var helm = helmList[e.player.getArmor(3).getDisplayName()]
        var chest = chestList[e.player.getArmor(2).getDisplayName()]
        var leg = legList[e.player.getArmor(1).getDisplayName()]
        var boot = bootList[e.player.getArmor(0).getDisplayName()]
        if (helm == undefined) {helm = helmList["Air"]}
        if (chest == undefined) {chest = chestList["Air"]}
        if (leg == undefined) {leg = legList["Air"]}
        if (boot == undefined) {boot = bootList["Air"]}
                //Sets stats
        data.put("%Infection",  helm["Infection"] * chest["Infection"] * leg["Infection"] * boot["Infection"])
        data.put("%dInternal", helm["dInternal"] * chest["dInternal"] * leg["dInternal"] * boot["dInternal"])
        data.put("%Radiation", helm["Radiation"] * chest["Radiation"] * leg["Radiation"] * boot["Radiation"])
        data.put("%Artery", helm["Artery"] * chest["Artery"] * leg["Artery"] * boot["Artery"])
        data.put("%bInternal", helm["bInternal"] * chest["bInternal"] * leg["bInternal"] * boot["bInternal"])
        data.put("%Bleeding", helm["Bleeding"] * chest["Bleeding"] * leg["Bleeding"] * boot["Bleeding"])
        data.put("%Gunshot", helm["Gunshot"] * chest["Gunshot"] * leg["Gunshot"] * boot["Gunshot"])
        data.put("%Blunt", helm["Blunt"] * chest["Blunt"] * leg["Blunt"] * boot["Blunt"])
        data.put("%Pierce", helm["Pierce"] * chest["Pierce"] * leg["Pierce"] * boot["Pierce"])
      }
    }
    function damaged (e) {
      var S = e.damageSource.getImmediateSource()
      if (S != null && S.getType() == 1) {
        if (S.getMainhandItem().isEmpty()) {
          e.damage = 2 * e.player.storeddata.get("%Blunt")
        }
      }
      var helm = e.player.getArmor(3)
      var chest = e.player.getArmor(2)
      var leg = e.player.getArmor(1)
      var boot = e.player.getArmor(0)
      helm.setDamage(helm.getDamage() - (e.damage / helm.getMaxDamage()))
      chest.setDamage(chest.getDamage() - (e.damage / chest.getMaxDamage()))
      leg.setDamage(leg.getDamage() - (e.damage / leg.getMaxDamage()))
      boot.setDamage(boot.getDamage() - (e.damage / boot.getMaxDamage()))
    }
    function attack (e) {
      if (!e.player.timers.has(500) && e.player.storeddata.get("Endurance") > 10 && e.player.getMainhandItem().isEmpty()) {
        e.player.storeddata.put("Endurance", e.player.storeddata.get("Endurance") - 10)
        e.player.timers.forceStart(500, 20, false)
      }
      if (e.player.timers.has(500) && !e.player.getMainhandItem().isEmpty()) {
        e.setCanceled(true)
      }
    }
    