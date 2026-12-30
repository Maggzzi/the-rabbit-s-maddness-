import Phaser from "phaser"
import BootScene from "./scenes/BootScene";
import PreloadScene from "./scenes/PreloadScene";
import MenuScene from "./scenes/MenuScene";
import LevelOneGameScene from "./scenes/LevelOneGameScene";


const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 1208,
    height: 720,
    backgroundColor: '#c5e9d8',
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {x: 0, y: 300},
            debug: true
        }
    },
    scene: [
       BootScene,
       PreloadScene,
       MenuScene,
       LevelOneGameScene 
    ]
};

const game =  new Phaser.Game(config)

export default game;