input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    basic.showLeds(`
        . . . . .
        . # # # .
        . . . . .
        # . . . #
        . # # # .
        `)
})
bluetooth.onBluetoothConnected(function () {
    basic.showString("Bluetooth Connected!")
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showString("Bluetooth Disconnected!")
})
input.onButtonPressed(Button.A, function () {
    pins.digitalWritePin(DigitalPin.P0, 1)
})
input.onGesture(Gesture.TiltLeft, function () {
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Noise, 1090, 5000, 211, 255, 5000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
})
input.onSound(DetectedSound.Loud, function () {
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    basic.showString(bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine)))
    bluetooth.uartWriteLine("OK!")
})
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    pins.digitalWritePin(DigitalPin.P1, 1)
})
input.onGesture(Gesture.Shake, function () {
    music.stopMelody(MelodyStopOptions.All)
})
input.onGesture(Gesture.TiltRight, function () {
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Square, 1600, 89, 255, 255, 5000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.LogoDown, function () {
    music.setBuiltInSpeakerEnabled(true)
    music.play(music.stringPlayable("C5 A B F A C G E ", 300), music.PlaybackMode.LoopingInBackground)
})
input.onSound(DetectedSound.Quiet, function () {
    basic.showIcon(IconNames.Yes)
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    pins.digitalWritePin(DigitalPin.P0, 0)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    pins.digitalWritePin(DigitalPin.P1, 0)
})
basic.showString("READY!")
bluetooth.startUartService()
