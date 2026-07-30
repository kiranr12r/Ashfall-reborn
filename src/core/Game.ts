import * as THREE from "three";

import { Engine } from "./Engine";
import { Player } from "../entities/Player";
import { ThirdPersonCamera } from "../camera/ThirdPersonCamera";

export class Game {

    private engine: Engine;

    private player!: Player;

    private cameraController!: ThirdPersonCamera;

    constructor() {

        this.engine = new Engine();

        this.createGround();

        this.initialize();

    }

    //------------------------------------------------
    // Initialize Game
    //------------------------------------------------

    private async initialize() {

        this.player = new Player();

        await this.player.load();

        this.engine.sceneManager.scene.add(
            this.player.model
        );

        this.cameraController = new ThirdPersonCamera(
            this.engine.camera,
            this.player,
            this.engine.input.mouse
        );

        this.engine.start(() => this.update());

    }

    //------------------------------------------------
    // Ground
    //------------------------------------------------

    private createGround() {

        const geometry = new THREE.PlaneGeometry(100, 100);

        const material = new THREE.MeshStandardMaterial({
            color: 0x3a7d44
        });

        const ground = new THREE.Mesh(
            geometry,
            material
        );

        ground.rotation.x = -Math.PI / 2;

        ground.receiveShadow = true;

        this.engine.sceneManager.scene.add(ground);

    }

    //------------------------------------------------
    // Update
    //------------------------------------------------

    private update() {

        if (!this.player.model)
            return;

        this.cameraController.update();

    }

}