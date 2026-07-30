import * as THREE from "three";
import { Player } from "../entities/Player";
import { Mouse } from "../input/Mouse";

export class ThirdPersonCamera {

    private camera: THREE.PerspectiveCamera;

    private player: Player;

    private mouse: Mouse;

    // Camera Settings
    private distance = 8;

    private smoothness = 0.12;

    constructor(
        camera: THREE.PerspectiveCamera,
        player: Player,
        mouse: Mouse
    ) {

        this.camera = camera;
        this.player = player;
        this.mouse = mouse;

    }

    public update() {

        if (!this.player.model) return;

        //----------------------------------------
        // Mouse Rotation
        //----------------------------------------

        const yaw = this.mouse.yaw;

        const pitch = THREE.MathUtils.clamp(
            this.mouse.pitch,
            -0.7,
            0.5
        );

        //----------------------------------------
        // Character Bounding Box
        //----------------------------------------

        const box = new THREE.Box3().setFromObject(this.player.model);

        const center = new THREE.Vector3();

        const size = new THREE.Vector3();

        box.getCenter(center);

        box.getSize(size);

        //----------------------------------------
        // Look At Upper Body
        //----------------------------------------

        const target = center.clone();

        target.y += size.y * 0.35;

        //----------------------------------------
        // Camera Offset (Behind Character)
        //----------------------------------------

        const offset = new THREE.Vector3(

            -Math.sin(yaw) * Math.cos(pitch),

            Math.sin(pitch),

            -Math.cos(yaw) * Math.cos(pitch)

        );

        offset.multiplyScalar(this.distance);

        //----------------------------------------
        // Desired Position
        //----------------------------------------

        const desiredPosition = target.clone().add(offset);

        //----------------------------------------
        // Smooth Camera
        //----------------------------------------

        this.camera.position.lerp(

            desiredPosition,

            this.smoothness

        );

        //----------------------------------------
        // Look At Player
        //----------------------------------------

        this.camera.lookAt(target);

    }

}