import Phaser from "phaser";

export default class PreloadScene extends Phaser.Scene
{
    constructor ()
    {
        super('PreloadScene')
    }

    preload ()
    {
        this.load.image('dude', '/assets/entities/dude.png')
        this.load.image('platform', '/assets/environment/platform.png')
    }

    create ()
    {
        this.scene.start('LevelOneGameScene')
    }
}