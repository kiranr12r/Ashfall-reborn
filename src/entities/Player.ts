import * as THREE from "three";

import { AssetManager } from "../managers/AssetManager";
import { AnimationController } from "../animation/AnimationController";

export class Player {

    //------------------------------------------
    // Model
    //------------------------------------------

    public model!: THREE.Group;

    public animations?: AnimationController;

    //------------------------------------------
    // Movement
    //------------------------------------------

    public velocity = new THREE.Vector3();

    public direction = new THREE.Vector3();

    public walkSpeed = 5;

    public sprintSpeed = 9;

    public jumpForce = 7;

    public gravity = -18;

    public isGrounded = true;

    //------------------------------------------
    // Asset Manager
    //------------------------------------------

    private assets = new AssetManager();

    //------------------------------------------
    // Load Player
    //------------------------------------------

    public async load(): Promise<void> {

        //------------------------------------------
        // Load FBX Model
        //------------------------------------------

        this.model = await this.assets.loadModel(
            "/assets/models/player.fbx"
        );

        //------------------------------------------
        // Scale
        //------------------------------------------

        this.model.scale.setScalar(0.005);

        //------------------------------------------
        // Position
        //------------------------------------------

        this.model.position.set(0, 0, 0);

        //------------------------------------------
        // Rotation
        //------------------------------------------

        this.model.rotation.y = Math.PI;

        //------------------------------------------
        // Enable Shadows
        //------------------------------------------

        this.model.traverse((child) => {

            if (child instanceof THREE.Mesh) {

                child.castShadow = true;
                child.receiveShadow = true;

            }

        });

        //------------------------------------------
        // Animation Controller
        //------------------------------------------

        this.animations = new AnimationController(
            this.model
        );

        //------------------------------------------
        // Debug Information
        //------------------------------------------

        const box = new THREE.Box3().setFromObject(this.model);

        const size = new THREE.Vector3();
        const center = new THREE.Vector3();

        box.getSize(size);
        box.getCenter(center);

        console.log("=================================");
        console.log("PLAYER LOADED");
        console.log("=================================");

        console.log(
            "Player Size:",
            size.x,
            size.y,
            size.z
        );

        console.log(
            "Player Center:",
            center.x,
            center.y,
            center.z
        );

        console.log(
            "Player Scale:",
            this.model.scale.x,
            this.model.scale.y,
            this.model.scale.z
        );

        console.log(
            "Player Position:",
            this.model.position.x,
            this.model.position.y,
            this.model.position.z
        );

        console.log(
            "Player Rotation:",
            this.model.rotation.x,
            this.model.rotation.y,
            this.model.rotation.z
        );

        //------------------------------------------
        // Print Model Hierarchy
        //------------------------------------------

        console.log("===== MODEL HIERARCHY =====");

        this.model.traverse((child) => {

            console.log(
                child.type,
                child.name
            );

        });

        console.log("===========================");

    }

}