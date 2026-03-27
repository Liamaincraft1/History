/**
 * @param {PlayerEvent.InitEvent} e
 */
function init(e){
    e.player.getStoreddata().put("usedGrab", false)
}
/**
 * @param {PlayerEvent.KeyPressedEvent} e
 */
function keyPressed(e){
    if (e.key == 32 && e.player.getStoreddata().get("usedGrab") == false) {
        var angle = e.player.getRotation()
        var pitch = -e.player.getPitch() * Math.PI / 180
        var dx = -Math.sin(angle * Math.PI / 180) * (2 * Math.cos(pitch))
        var dy = Math.sin(pitch) * 2
        var dz = Math.cos(angle * Math.PI / 180) * (2 * Math.cos(pitch))
        e.player.setMotionX(dx * 0.4)
        e.player.setMotionY(dy * 0.3 + 0.3)
        e.player.setMotionZ(dz * 0.4)
        e.player.getStoreddata().put("usedGrab", true)
    }
}

/**
 * @param {PlayerEvent.UpdateEvent} e
 */
function tick(e){
    if (e.player.getMCEntity().field_70122_E == true) {
        e.player.getStoreddata().put("usedGrab", false)
    }
    e.player.message(e.player.getStoreddata().get("usedGrab"))
}