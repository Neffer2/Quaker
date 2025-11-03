export class Menu extends Phaser.Scene {
    nextBtn; 

    constructor ()
    {
        super('Menu');
    }

    create ()
    {
        
    }

    init(){
        this.cameras.main.fadeIn(1000, 0, 0, 0);
        this.add.image(0, 0, 'bg').setScale(.48).setOrigin(0);
        this.nextBtn = this.add.image(this.game.config.width/2, this.game.config.height - 150, 'next_btn').setScale(1).setInteractive();

        this.nextBtn.on('pointerdown', () => {
            this.nextBtn.setScale(0.9);
            setTimeout(() => {
                this.scene.start('GameSelect');
            }, 350);
        });

        this.nextBtn.on('pointerout', () => {
            this.nextBtn.setScale(1);
        });
    }
} 