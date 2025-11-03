export class Preloader extends Phaser.Scene {
    constructor ()
    {
        super('Preloader');
    }

    preload ()
    {
        this.load.setPath('public/assets');
        // Menu
        this.load.image('bg', 'elems/menu/bg.jpg');
        this.load.image('next_btn', 'elems/menu/next_btn.png');

        // Juego
        this.load.image('bg_2', 'elems/juego/bg_2.jpg');
        this.load.image('bg_1', 'elems/juego/bg_1.jpg');
        this.load.image('cereal', 'elems/juego/cereal.png');
        this.load.image('vaso', 'elems/juego/vaso.png');
        this.load.image('cafe', 'elems/juego/cafe.png');
        this.load.image('gota_1', 'elems/juego/gota_1.png');
        this.load.image('gota_2', 'elems/juego/gota_2.png');
        this.load.image('gota_3', 'elems/juego/gota_3.png');
        this.load.image('time_board', 'elems/juego/time_board.png');
        this.load.image('progress_bar', 'elems/juego/progress_bar.png');
        this.load.image('popup', 'elems/juego/frame.png');
        this.load.image('text', 'elems/juego/text.png');
        this.load.image('cafe_1', 'elems/juego/cafe_1.png');
        this.load.image('cafe_2', 'elems/juego/cafe_2.png');
        this.load.image('cereal_1', 'elems/juego/cereal_1.png');
        this.load.image('cereal_2', 'elems/juego/cereal_2.png');
    }
 
    create ()
    {
        this.scene.start('Menu');
    } 
}