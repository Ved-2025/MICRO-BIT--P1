input.onLogoEvent(TouchButtonEvent.LongPressed, function on_logo_long_pressed() {
    basic.showLeds(`
        . . . . .
        . # # # .
        . . . . .
        # . . . #
        . # # # .
        `)
})
bluetooth.onBluetoothConnected(function on_bluetooth_connected() {
    basic.showString("Bluetooth Connected!")
})
bluetooth.onBluetoothDisconnected(function on_bluetooth_disconnected() {
    basic.showString("Bluetooth Disconnected!")
})
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    pins.digitalWritePin(DigitalPin.P0, 1)
})
input.onGesture(Gesture.TiltLeft, function on_gesture_tilt_left() {
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Noise, 1090, 5000, 211, 255, 5000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
})
input.onSound(DetectedSound.Loud, function on_sound_loud() {
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function on_uart_data_received() {
    basic.showString(bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine)))
    bluetooth.uartWriteLine("OK!")
})
input.onButtonPressed(Button.AB, function on_button_pressed_ab() {
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    pins.digitalWritePin(DigitalPin.P1, 1)
})
input.onGesture(Gesture.Shake, function on_gesture_shake() {
    music.stopMelody(MelodyStopOptions.All)
})
input.onGesture(Gesture.TiltRight, function on_gesture_tilt_right() {
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Square, 1600, 89, 255, 255, 5000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.LogoDown, function on_gesture_logo_down() {
    music.setBuiltInSpeakerEnabled(true)
    music.play(music.stringPlayable("C5 A B F A C G E ", 300), music.PlaybackMode.LoopingInBackground)
})
input.onSound(DetectedSound.Quiet, function on_sound_quiet() {
    basic.showIcon(IconNames.Yes)
})
input.onLogoEvent(TouchButtonEvent.Touched, function on_logo_touched() {
    pins.digitalWritePin(DigitalPin.P0, 0)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function on_logo_pressed() {
    pins.digitalWritePin(DigitalPin.P1, 0)
})
bluetooth.startUartService()
