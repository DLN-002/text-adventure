function quest3 () {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`a_fairy_and_an_ogre`), music.PlaybackMode.InBackground)
    adventure.addToTextlog("You are in the city of Stumbleburg.")
    adventure.addToTextlog("Press (A) To go into the general store.")
    adventure.addToTextlog("Press (B) To go to the tavern.")
    adventure.addToTextlog("Press (UP) To leave town and head north to the woods.")
    adventure.addToTextlog("Press (DOWN) To leave town and head south to the sea.")
    pauseUntil(() => controller.A.isPressed() || controller.B.isPressed() || (controller.up.isPressed() || controller.down.isPressed()))
    if (controller.A.isPressed()) {
        adventure.addToTextlog("You go into the general store.")
        adventure.addToTextlog("You enter a dimly lite room with a man behind a counter.")
        adventure.addToTextlog("The only thing they have for sale is extra lives.")
        quest4()
    }
    if (controller.B.isPressed()) {
        adventure.addToTextlog("You go into the tavern.")
        adventure.addToTextlog("The only person in the tavern other than the bartender is a mysterious traveler.")
        quest5()
    }
    if (controller.up.isPressed()) {
        adventure.addToTextlog("You leave town in the direction of the woods.")
    }
    if (controller.down.isPressed()) {
        adventure.addToTextlog("You leave town in the direction of the sea.")
    }
}
function quest4 () {
    adventure.addToTextlog("Press (A) To buy an extra life for 5 coin.")
    adventure.addToTextlog("Press (B) To leave.")
    pauseUntil(() => controller.A.isPressed() || controller.B.isPressed())
    if (controller.A.isPressed()) {
        if (4 < coins) {
            adventure.addToTextlog("You buy an extra life.")
            info.changeLifeBy(1)
            coins += -5
            adventure.setScoreOverride(adventure.Currency.Coins, coins)
            quest4()
        } else {
            adventure.addToTextlog("Not enough coins.")
            quest4()
        }
    }
    if (controller.B.isPressed()) {
        adventure.addToTextlog("You leave the store.")
        quest3()
    }
}
function quest1 () {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`quest_from_the_king`), music.PlaybackMode.InBackground)
    adventure.addImageToTextLog(assets.image`strum`)
    adventure.addToTextlog("A traveling minstrel approaches and asks you to join his adventuring party.")
    adventure.addToTextlog("Press (A) to go along.")
    adventure.addToTextlog("Press (B) to stay in your rundown house and live a boring life.")
    pauseUntil(() => controller.B.isPressed() || controller.A.isPressed())
    if (controller.A.isPressed()) {
        adventure.addToTextlog("you follow the minstrel into the woods.")
        info.setLife(5)
        coins = 5
        adventure.setScoreOverride(adventure.Currency.Coins, coins)
        quest2()
    }
    if (controller.B.isPressed()) {
        adventure.addToTextlog("Your adventure is over before it has even begun.")
        game.over(false)
    }
}
function quest2 () {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`to_the_ballroom`), music.PlaybackMode.InBackground)
    adventure.addImageToTextLog(assets.image`shipped`)
    adventure.addToTextlog("Out of the darkness jumps a goblin.")
    adventure.addToTextlog("Press (A) to turn and run.")
    adventure.addToTextlog("Press (B) to stand and fight.")
    pauseUntil(() => controller.A.isPressed() || controller.B.isPressed())
    if (controller.A.isPressed()) {
        adventure.addToTextlog("You escape with your life but loose your party in the rush.")
        info.changeLifeBy(-2)
        adventure.addToTextlog("The days go by and you start to starve.")
        info.changeLifeBy(-2)
        adventure.addToTextlog("Eventually you come out of the woods.")
        quest3()
    }
    if (controller.B.isPressed()) {
        adventure.addToTextlog("You quickly fell the goblin and get some gold for you efforts.")
        coins += 2
        adventure.setScoreOverride(adventure.Currency.Coins, coins)
        info.changeLifeBy(-1)
        adventure.addToTextlog("After some time you and your party must part ways.")
        quest3()
    }
}
function quest5 () {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`a_fairy_and_an_ogre`), music.PlaybackMode.InBackground)
    adventure.addToTextlog("Press (A) To talk to the mysterious traveler.")
    adventure.addToTextlog("Press (B) To leave.")
    pauseUntil(() => controller.A.isPressed() || controller.B.isPressed())
    if (controller.A.isPressed()) {
        adventure.addToTextlog("\"I ain't going to talk if that's what you want,\" he says. You get the hint and move on.")
        quest5()
    }
    if (controller.B.isPressed()) {
        adventure.addToTextlog("You leave the tavern.")
        quest3()
    }
}
info.onLifeZero(function () {
    game.over(false)
})
let coins = 0
quest1()
