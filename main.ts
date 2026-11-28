input.onButtonPressed(Button.A, function () {
    choice = randint(0, options.length - 1)
    basic.showString("" + (options[choice]))
})
let choice = 0
let options: string[] = []
options = [
"PE with Joe",
"watch a movie",
"play a board game",
"tidy our rooms",
"learn a song",
"bake a cake"
]
