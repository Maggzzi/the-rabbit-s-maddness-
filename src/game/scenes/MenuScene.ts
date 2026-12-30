import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene 
{
    constructor () 
    {
        super('MenuScene')
    }

    create ()
    {
        this.add.text(420, 350, "the rabbits madness", {
            fontSize: '32px',
            color: '#ffffff'
        });
    }
}