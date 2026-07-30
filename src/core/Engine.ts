import * as THREE from "three";

import { Renderer } from "./Renderer";
import { SceneManager } from "./SceneManager";
import { Time } from "./Time";
import { InputManager } from "../input/InputManager";

export class Engine {

    public renderer: Renderer;
    public sceneManager: SceneManager;

    public camera: THREE.PerspectiveCamera;

    public time: Time;

    public input: InputManager;

    private updateCallback?: () => void;

    constructor() {

        this.renderer = new Renderer();

        this.sceneManager = new SceneManager();

        this.time = new Time();

        this.input = new InputManager();

        this.camera = new THREE.PerspectiveCamera(

            75,

            window.innerWidth / window.innerHeight,

            0.1,

            1000

        );

        this.camera.position.set(0, 5, 10);

        window.addEventListener("resize", () => {

            this.camera.aspect = window.innerWidth / window.innerHeight;

            this.camera.updateProjectionMatrix();

        });

    }

    public start(update: () => void) {

        this.updateCallback = update;

        this.animate();

    }

    private animate = () => {

        requestAnimationFrame(this.animate);

        this.time.update();

        if (this.updateCallback) {

            this.updateCallback();

        }

        this.renderer.render(

            this.sceneManager.scene,

            this.camera

        );

    };

}