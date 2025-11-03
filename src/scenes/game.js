export class Game extends Phaser.Scene {
    // Useful vars
    width; height; mContext; floor; player; elemsFall = [];
    gotas = ['gota_1', 'gota_2', 'gota_3']; progressBar; progressFill;
    timeText; elemsInterval; timeRemaining = 30; gameTimer; textureType;
    maxScore = 20; // Puntos necesarios para llenar la barra

    // Movements
    goRight = false; goLeft = false; squareLeft; squareRight;
    
    // Filled
    gota; VELOCITY = 480;
    constructor ()
    {
        super('Game');
    }

    create(){
        this.mContext = this;
        const size = 360;
        this.squareLeft = this.add.rectangle(180, this.height-180, size, (size + 360))
            .setOrigin(0.5)
            // .setStrokeStyle(4, 0x000000)
            .setInteractive();

        this.squareRight = this.add.rectangle((this.width - 180), this.height-180, size, (size + 360))
            .setOrigin(0.5)
            // .setStrokeStyle(4, 0x000000)
            .setInteractive();  

        this.squareLeft.on('pointerdown', () => {
            this.goLeft = true;
            this.goRight = false;
        });

        this.squareRight.on('pointerdown', () => {
            this.goLeft = false;
            this.goRight = true;
        });

        this.input.on('pointerup', () => {  
            this.goLeft = false;
            this.goRight = false;
        });

        // Elems Fall
        this.elemsInterval = setInterval(() => {
            let elem = this.physics.add.sprite(Phaser.Math.Between(20, (this.width - 20)), 0, this.gotas[this.getRandomNumber(0, this.gotas.length)]).setScale(.6);
            this.elemsFall.push(elem);
        }, 800);

        // Time
        this.gameTimer = setInterval(() => {
            this.timeRemaining--;
            this.timeText.setText(this.timeRemaining);
            
            if (this.timeRemaining <= 0) {
                this.popUp();
            }
        }, 1000);

        // Colliders
        this.physics.add.overlap(this.player, this.elemsFall, this.hitElem, null, this);
    }

    update(){
        if (this.goLeft){
            this.player.setVelocityX(-this.VELOCITY);
        }else if (this.goRight){
            this.player.setVelocityX(this.VELOCITY);
        }else {
            this.player.setVelocityX(0);
        }
    }

    init(){
        this.width = this.game.config.width;
        this.height = this.game.config.height;
        this.add.image(0, 0, 'bg_2').setScale(.48).setOrigin(0);
        this.player = this.physics.add.sprite((this.width/2), this.height - 100, 'vaso', 0).setScale(.5);
        this.player.setSize(270, 360, true);
        this.player.score = 0;
        this.player.setCollideWorldBounds(true);
        this.textureType = this.scene.settings.data.type;

        let miniPlayer = this.add.image(74, (this.height/2) - 278, this.textureType).setDepth(5).setScale(1).angle = +10;
        let timeBoard = this.add.image(this.width - 160, 100, 'time_board').setDepth(1);
        this.timeText = this.add.text(timeBoard.x, timeBoard.y - 38, '30', {font: '58px primary-font', fill: '#fff'}).setDepth(1);
        
        // Barra de progreso
        this.progressBar = this.add.image(80, (this.height/2), 'progress_bar').setDepth(1);
        this.progressFill = this.add.rectangle(73, (this.height/2) + 260, 0, 500, 0xffffff)
            .setDepth(2)
            .setOrigin(0.5, 1);
    }

    getRandomNumber(min, max){
        return Math.floor(Math.random() * (max - min)) + min;
    }

    hitElem(player, elem){
        if (this.elemsInterval){
            player.score += 1;
            this.updateProgressBar(player.score);
        }
        this.elemsFall.splice(this.elemsFall.indexOf(elem), 1);
        elem.destroy();
    }

    updateProgressBar(score) {
        const progress = Math.min(score / this.maxScore, 1);
        const maxHeight = 500;
        const newHeight = progress * maxHeight;
        this.progressFill.setSize(40, newHeight);
    }

    popUp(){
        if (this.elemsInterval) {
            clearInterval(this.elemsInterval);
            this.elemsInterval = null;
        }
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }

        let popUp = this.add.image((this.width/2), (this.height/2), 'popup').setScale(1.5).setDepth(2);
        let title = this.add.text((this.width/2), (this.height/2) - 80, '¡BUEN TRABAJO!', {font: '80px primary-font', fill: '#fff'}).setDepth(2).setOrigin(0.5);
        let pts = this.add.text((this.width/2), (this.height/2) + 120, `LOGRASTE ACUMULAR \n ${this.player.score} PUNTOS \n SUBE TU ENERGÍA NATURAL \n CON QUAKER`, {
            font: '50px primary-font',
            fill: '#fff',
            align: 'center'
        }).setDepth(2).setOrigin(0.5);        

        this.mContext.scene.pause();
        setTimeout(() => {
            window.location.reload();
        }, 5000);
    }
}   