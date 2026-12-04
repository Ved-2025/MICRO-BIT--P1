def on_logo_long_pressed():
    basic.show_leds("""
        . . . . .
        . # # # .
        . . . . .
        # . . . #
        . # # # .
        """)
input.on_logo_event(TouchButtonEvent.LONG_PRESSED, on_logo_long_pressed)

def on_bluetooth_connected():
    basic.show_string("Bluetooth Connected!")
bluetooth.on_bluetooth_connected(on_bluetooth_connected)

def on_bluetooth_disconnected():
    basic.show_string("Bluetooth Disconnected!")
bluetooth.on_bluetooth_disconnected(on_bluetooth_disconnected)

def on_button_pressed_a():
    pins.digital_write_pin(DigitalPin.P0, 1)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_gesture_tilt_left():
    music.set_volume(255)
    music.play(music.create_sound_expression(WaveShape.NOISE,
            1090,
            5000,
            211,
            255,
            5000,
            SoundExpressionEffect.NONE,
            InterpolationCurve.LINEAR),
        music.PlaybackMode.UNTIL_DONE)
input.on_gesture(Gesture.TILT_LEFT, on_gesture_tilt_left)

def on_sound_loud():
    basic.show_leds("""
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        """)
input.on_sound(DetectedSound.LOUD, on_sound_loud)

def on_uart_data_received():
    basic.show_string(bluetooth.uart_read_until(serial.delimiters(Delimiters.NEW_LINE)))
    bluetooth.uart_write_line("OK!")
bluetooth.on_uart_data_received(serial.delimiters(Delimiters.NEW_LINE),
    on_uart_data_received)

def on_button_pressed_ab():
    basic.clear_screen()
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    pins.digital_write_pin(DigitalPin.P1, 1)
input.on_button_pressed(Button.B, on_button_pressed_b)

def on_gesture_shake():
    music.stop_melody(MelodyStopOptions.ALL)
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

def on_gesture_tilt_right():
    music.set_volume(255)
    music.play(music.create_sound_expression(WaveShape.SQUARE,
            1600,
            89,
            255,
            255,
            5000,
            SoundExpressionEffect.NONE,
            InterpolationCurve.CURVE),
        music.PlaybackMode.UNTIL_DONE)
input.on_gesture(Gesture.TILT_RIGHT, on_gesture_tilt_right)

def on_gesture_logo_down():
    music.set_built_in_speaker_enabled(True)
    music.play(music.string_playable("C5 A B F A C G E ", 300),
        music.PlaybackMode.LOOPING_IN_BACKGROUND)
input.on_gesture(Gesture.LOGO_DOWN, on_gesture_logo_down)

def on_sound_quiet():
    basic.show_icon(IconNames.YES)
input.on_sound(DetectedSound.QUIET, on_sound_quiet)

def on_logo_touched():
    pins.digital_write_pin(DigitalPin.P0, 0)
input.on_logo_event(TouchButtonEvent.TOUCHED, on_logo_touched)

def on_logo_pressed():
    pins.digital_write_pin(DigitalPin.P1, 0)
input.on_logo_event(TouchButtonEvent.PRESSED, on_logo_pressed)

bluetooth.start_uart_service()