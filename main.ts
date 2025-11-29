input.onButtonPressed(Button.A, function () {
    if (isRunning) {
        isRunning = false
        // Иконка паузы
        basic.showIcon(IconNames.Triangle)
    } else {
        isRunning = true
        // Иконка запуска
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    isRunning = false
    elapsedTime = 0
    basic.clearScreen()
    basic.showString("0")
})
let elapsedTime = 0
let isRunning = false
basic.clearScreen()
basic.showString("0")
basic.forever(function () {
    if (isRunning) {
        // Показываем текущее количество секунд
        basic.showNumber(elapsedTime)
        // Увеличиваем счетчик на 1
        elapsedTime += 1
        // Ждем 1 секунду
        basic.pause(1000)
    }
})
basic.forever(function () {
	
})
