let check = 0
input.onButtonPressed(Button.A, function () {
    GigoFuture.setMotorSpeed(GigoMotor.E, Direction.Right, 25)
})
input.onButtonPressed(Button.B, function () {
    GigoFuture.stopMotor(GigoMotor.E)
})
basic.forever(function () {
    check = GigoFuture.analogRead(PinAnalog.P1)
    if (check >= 500) {
        GigoFuture.stopMotor(GigoMotor.E)
    }
})
