import Phaser from "phaser";

export default class BootScene extends Phaser.Scene
{
    constructor ()
    {
        super('BootScene');
    }

    create () {
        console.log("bootscene works!")
        this.scene.start('PreloadScene')
    }
}
