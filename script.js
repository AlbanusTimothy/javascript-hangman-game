
window.onload = function() {

    var alphabet = ['a', 'b', 'c', 'd', 'e', 'f',
        'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o',
        'p', 'q', 'r', 's', 't', 'u', 'v', 'w',
        'x', 'y', 'z'];

    var categories;
    var chosenCategory;
    var word;
    var guesses = [];
    var lives;
    var counter;
    var space;

    var showLives = document.getElementById('mylives');
    var showCategory = document.getElementById('categoryName');
    var getHint = document.getElementById('hint');
    var showClue = document.getElementById('clue');
    var myButtons = document.getElementById('buttons');
    var wordHolder = document.getElementById('hold');

    var myStickman = document.getElementById('stickman');
    var context = myStickman.getContext('2d');

    var hints = [
        [
            "based in north london",
            "based in birmingham",
            "based on the south coast",
            "based in west london",
            "based in brighton",
            "based in burnley",
            "based in west london",
            "based in south london",
            "based in merseyside",
            "based in west london",
            "based in leeds",
            "based in merseyside",
            "based in manchester",
            "based in manchester",
            "based in newcastle",
            "based in nottingham",
            "based in sunderland",
            "based in north london"
        ],
        [
            "a tragic love story aboard a ship",
            "a science fiction epic about a distant planet",
            "a dream within a dream",
            "an ancient roman general seeks revenge",
            "a journey through space and time",
            "a giant shark terrorizes a beach town",
            "a comic book villain from gotham",
            "a princess with ice powers",
            "a hacker discovers a simulated reality",
            "a superhero from wakanda"
        ],
        [
            "capital of kenya",
            "capital of england",
            "capital of france",
            "capital of japan",
            "the big apple",
            "famous city in the united arab emirates",
            "capital of italy",
            "capital of germany",
            "major city in india",
            "port city in south africa"
        ]
    ];

    categories = [
        [
            "arsenal", "aston villa", "bournemouth", "brentford",
            "brighton", "burnley", "chelsea", "crystal palace",
            "everton", "fulham", "leeds united", "liverpool",
            "manchester city", "manchester united", "newcastle united",
            "nottingham forest", "sunderland", "tottenham"
        ],
        [
            "titanic", "avatar", "inception", "gladiator",
            "interstellar", "jaws", "joker", "frozen",
            "the matrix", "black panther"
        ],
        [
            "nairobi", "london", "paris", "tokyo", "new york",
            "dubai", "rome", "berlin", "mumbai", "cape town"
        ]
    ];

    // Create alphabet buttons
    var buttons = function() {

        myButtons.innerHTML = "";

        var letters = document.createElement('ul');
        letters.id = 'alphabet';

        for (var i = 0; i < alphabet.length; i++) {

            var list = document.createElement('li');

            list.id = 'letter';
            list.innerHTML = alphabet[i];

            letters.appendChild(list);
            check(list);
        }

        myButtons.appendChild(letters);
    };

    // Select category
    var selectCat = function() {

        var categoryIndex = categories.indexOf(chosenCategory);

        if (categoryIndex === 0) {
            showCategory.innerHTML =
                "The chosen category is Premier League Football Teams";

        } else if (categoryIndex === 1) {
            showCategory.innerHTML = "The chosen category is Films";

        } else if (categoryIndex === 2) {
            showCategory.innerHTML = "The chosen category is Cities";
        }
    };

    // Display word placeholders
    var result = function() {

        var correct = document.createElement('ul');

        correct.id = 'my-word';

        for (var i = 0; i < word.length; i++) {

            var guess = document.createElement('li');

            guess.className = 'guess';

            if (word[i] === "-") {
                guess.innerHTML = "-";
                space++;

            } else {
                guess.innerHTML = "_";
            }

            guesses.push(guess);
            correct.appendChild(guess);
        }

        wordHolder.appendChild(correct);
    };

    // Show lives and game status
    var comments = function() {

        showLives.innerHTML = "You have " + lives + " lives remaining";

        if (counter + space === guesses.length) {

            showLives.innerHTML = "You Win!";

            myButtons.innerHTML =
                "<b>CONGRATULATIONS! YOU WON!</b>";

        } else if (lives === 0) {

            showLives.innerHTML = "Game Over!";

            myButtons.innerHTML =
                "<b>YOU LOST! GAME OVER!<br>BETTER LUCK NEXT TIME!</b>";
        }
    };

    // Draw hangman
    var draw = function(x1, y1, x2, y2) {

        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.stroke();
    };

    var frame1 = function() {
        draw(10, 150, 150, 150);
    };

    var frame2 = function() {
        draw(30, 150, 30, 10);
    };

    var frame3 = function() {
        draw(30, 10, 100, 10);
    };

    var frame4 = function() {
        draw(100, 10, 100, 30);
    };

    var head = function() {
        context.beginPath();
        context.arc(100, 42, 12, 0, Math.PI * 2, true);
        context.stroke();
    };

    var torso = function() {
        draw(100, 54, 100, 100);
    };

    var rightArm = function() {
        draw(100, 65, 125, 85);
    };

    var leftArm = function() {
        draw(100, 65, 75, 85);
    };

    var rightLeg = function() {
        draw(100, 100, 125, 130);
    };

    var leftLeg = function() {
        draw(100, 100, 75, 130);
    };

    var drawArray = [
        frame1, frame2, frame3, frame4, head,
        torso, rightArm, leftArm, rightLeg, leftLeg
    ];

    // Initialize canvas
    var canvas = function() {

        context.clearRect(0, 0, myStickman.width, myStickman.height);

        context.beginPath();
        context.strokeStyle = '#fff';
        context.lineWidth = 2;
        context.lineCap = 'round';
    };

    // Animate hangman
    var animate = function() {

        var drawMe = 10 - lives - 1;

        if (drawMe >= 0 && drawMe < drawArray.length) {
            drawArray[drawMe]();
        }
    };

    // Check clicked letter
    var check = function(list) {

        list.onclick = function() {

            if (lives === 0 || counter + space === guesses.length) {
                return;
            }

            var guess = this.innerHTML;

            this.setAttribute('class', 'active');
            this.onclick = null;

            var correctGuess = false;

            for (var i = 0; i < word.length; i++) {

                if (word[i] === guess) {

                    guesses[i].innerHTML = guess;
                    counter++;
                    correctGuess = true;
                }
            }

            if (!correctGuess) {

                lives--;
                animate();
            }

            comments();
        };
    };

    // Play game
    var play = function() {

        chosenCategory =
            categories[Math.floor(Math.random() * categories.length)];

        word =
            chosenCategory[Math.floor(Math.random() * chosenCategory.length)];

        word = word.replace(/\s/g, "-");

        console.log(word);

        guesses = [];
        lives = 10;
        counter = 0;
        space = 0;

        buttons();
        result();
        comments();
        selectCat();
        canvas();
    };

    // Start game
    play();

    // Hint
    getHint.onclick = function() {

        var categoryIndex = categories.indexOf(chosenCategory);

        var originalWord = word.replace(/-/g, " ");

        var hintIndex = chosenCategory.indexOf(originalWord);

        showClue.innerHTML =
            "Clue: " + hints[categoryIndex][hintIndex];
    };

    // Reset game
    document.getElementById('reset').onclick = function() {

        myButtons.innerHTML = "";
        wordHolder.innerHTML = "";

        showClue.innerHTML = "Clue";
        showCategory.innerHTML = "";

        play();
    };

};
