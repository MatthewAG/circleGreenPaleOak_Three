player.onChat("radiusGreenPale", function (radius) {
    radius = Math.abs(radius)
    if (radius < 7) {
        radius = 7
    }
    shapes.sphere(
    blocks.blockByName("glass"),
    agent.getPosition(),
    radius,
    ShapeOperation.Replace
    )
})
player.onChat("diameterGreenPale", function (diameter) {
    player.runChatCommandWithArguments("radiusGreenPale", world(diameter / 2, 0, 0).toString())
})
player.onChat("location", function () {
    agent.teleportToPlayer()
})
