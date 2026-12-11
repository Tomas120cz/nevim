let raketa: game.LedSprite = null
let m1: game.LedSprite = null
let m2: game.LedSprite = null
let m3: game.LedSprite = null
let m4: game.LedSprite = null
let strela: game.LedSprite = null
let rychlost = 350
let zivoty = 3
let skore = 0
let legenda = 0
let trava = 0
let nabito = 1
let casStrely = 0

function resetM(m: game.LedSprite) {
    m.set(LedSpriteProperty.Y, 0)
    let x = randint(0, 4)
    if (x == m1.get(LedSpriteProperty.X) && x == m2.get(LedSpriteProperty.X)) {
        x = (x + 2) % 5
    }
    m.set(LedSpriteProperty.X, x)
}

function skryjHru() {
    raketa.set(LedSpriteProperty.Brightness, 0)
    m1.set(LedSpriteProperty.Brightness, 0)
    m2.set(LedSpriteProperty.Brightness, 0)
    m3.set(LedSpriteProperty.Brightness, 0)
    m4.set(LedSpriteProperty.Brightness, 0)
}

function obnovHru() {
    if (nabito == 1) {
        raketa.set(LedSpriteProperty.Brightness, 255)
    } else {
        raketa.set(LedSpriteProperty.Brightness, 70)
    }
    m1.set(LedSpriteProperty.Brightness, 120)
    m2.set(LedSpriteProperty.Brightness, 120)
    m3.set(LedSpriteProperty.Brightness, 120)
    m4.set(LedSpriteProperty.Brightness, 120)
}

function zkontrolujMilniky() {
    if (skore >= 350000 && legenda == 0) {
        legenda = 1
        skryjHru()
        basic.clearScreen()
        music.beginMelody(music.builtInMelody(Melodies.Entertainer), MelodyOptions.OnceInBackground)
        basic.showLeds(`
            # . # . #
            # # # # #
            # # # # #
            # # # # #
            . . . . .
            `)
        basic.pause(1200)
        basic.clearScreen()
        basic.showString("LEGENDA")
        basic.clearScreen()
        obnovHru()
    }
    if (skore >= 500000 && trava == 0) {
        trava = 1
        skryjHru()
        basic.clearScreen()
        music.beginMelody(music.builtInMelody(Melodies.Funk), MelodyOptions.OnceInBackground)
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
        basic.pause(1000)
        basic.clearScreen()
        basic.showString("JDI SE DOTKNOUT TRAVY")
        basic.clearScreen()
        obnovHru()
    }
}

input.onButtonPressed(Button.A, function () {
    raketa.change(LedSpriteProperty.X, -1)
    music.playTone(330, 15)
})

input.onButtonPressed(Button.B, function () {
    raketa.change(LedSpriteProperty.X, 1)
    music.playTone(392, 15)
})

input.onButtonPressed(Button.AB, function () {
    if (nabito == 1) {
        nabito = 0
        casStrely = input.runningTime()
        raketa.set(LedSpriteProperty.Brightness, 70)
        music.playTone(1047, 30)
        strela = game.createSprite(raketa.get(LedSpriteProperty.X), 3)
        for (let i = 0; i < 4; i++) {
            basic.pause(20)
            if (strela.isTouching(m1)) { resetM(m1); skore += 500; break }
            if (strela.isTouching(m2)) { resetM(m2); skore += 500; break }
            if (strela.isTouching(m3)) { resetM(m3); skore += 500; break }
            if (strela.isTouching(m4)) { resetM(m4); skore += 500; break }
            strela.change(LedSpriteProperty.Y, -1)
        }
        strela.delete()
        zkontrolujMilniky()
    } else {
        music.playTone(110, 40)
    }
})

input.onGesture(Gesture.Shake, function () {
    control.reset()
})

music.beginMelody(music.builtInMelody(Melodies.PowerUp), MelodyOptions.OnceInBackground)
basic.showLeds(`
    . . # . .
    . # # # .
    . # # # .
    # # # # #
    . # . # .
    `)
basic.pause(450)
basic.clearScreen()

raketa = game.createSprite(2, 4)
raketa.set(LedSpriteProperty.Brightness, 255)
m1 = game.createSprite(0, 0)
m1.set(LedSpriteProperty.Brightness, 120)
m2 = game.createSprite(2, 1)
m2.set(LedSpriteProperty.Brightness, 120)
m3 = game.createSprite(4, 2)
m3.set(LedSpriteProperty.Brightness, 120)
m4 = game.createSprite(1, 3)
m4.set(LedSpriteProperty.Brightness, 120)

basic.forever(function () {
    basic.pause(rychlost)

    if (nabito == 0 && input.runningTime() - casStrely >= 4000) {
        nabito = 1
        raketa.set(LedSpriteProperty.Brightness, 255)
        music.playTone(784, 30)
    }

    if (m1.get(LedSpriteProperty.Y) < 4) { m1.change(LedSpriteProperty.Y, 1) } else {
        if (m1.isTouching(raketa)) { zivoty += -1; music.playTone(110, 200) } else { skore += 100 }
        resetM(m1)
    }

    if (m2.get(LedSpriteProperty.Y) < 4) { m2.change(LedSpriteProperty.Y, 1) } else {
        if (m2.isTouching(raketa)) { zivoty += -1; music.playTone(110, 200) } else { skore += 100 }
        resetM(m2)
    }

    if (m3.get(LedSpriteProperty.Y) < 4) { m3.change(LedSpriteProperty.Y, 1) } else {
        if (m3.isTouching(raketa)) { zivoty += -1; music.playTone(110, 200) } else { skore += 100 }
        resetM(m3)
    }

    if (m4.get(LedSpriteProperty.Y) < 4) { m4.change(LedSpriteProperty.Y, 1) } else {
        if (m4.isTouching(raketa)) { zivoty += -1; music.playTone(110, 200) } else { skore += 100 }
        resetM(m4)
    }

    zkontrolujMilniky()

    if (zivoty <= 0) {
        raketa.delete(); m1.delete(); m2.delete(); m3.delete(); m4.delete()
        basic.clearScreen()
        music.beginMelody(music.builtInMelody(Melodies.Wawawawaa), MelodyOptions.OnceInBackground)
        basic.showString("SKORE:")
        basic.showNumber(skore)
        while (true) { basic.pause(100) }
    }

    if (rychlost > 175) { rychlost += -2 }
})