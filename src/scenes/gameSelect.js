export class GameSelect extends Phaser.Scene {
    cafe; cereal; width; height;
    constructor ()
    {
        super('GameSelect');
    }

    create ()
    {
        this.cafe.on('pointerdown', () => {
            this.cafe.setTexture('cafe_2');
            setTimeout(() => {
                this.scene.start('Game', { type: 'cafe' });
            }, 600);
        });

        this.cereal.on('pointerdown', () => {
            this.cereal.setTexture('cereal_2');
            setTimeout(() => {
                this.scene.start('Game', { type: 'cereal' });
            }, 600);
        });
    }

    init(){
        this.width = this.game.config.width;
        this.height = this.game.config.height;
        this.add.image(0, 0, 'bg_1').setScale(.48).setOrigin(0);
        this.cafe = this.add.image(this.width/4, this.height/2, 'cafe_1').setScale(1).setOrigin(0.5);
        this.cereal = this.add.image(((this.width/2) + this.width/4), (this.height/2) - 18, 'cereal_1').setScale(1).setOrigin(0.5);
        this.add.image(this.width/2, ((this.height/2) + 400), 'text').setScale(1).setOrigin(0.5);

        this.cafe.setInteractive();
        this.cereal.setInteractive();
    }
} 