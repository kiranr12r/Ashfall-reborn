export class Mouse {

    public deltaX = 0;
    public deltaY = 0;

    public yaw = 0;
    public pitch = 20;

    constructor() {

        window.addEventListener("mousemove", (e) => {

            if (document.pointerLockElement) {

                this.deltaX = e.movementX;
                this.deltaY = e.movementY;

            }

        });

        window.addEventListener("click", () => {

            document.body.requestPointerLock();

        });

    }

    public update() {

        this.yaw -= this.deltaX * 0.002;

        this.pitch -= this.deltaY * 0.002;

        this.pitch = Math.max(
            -1.2,
            Math.min(1.2, this.pitch)
        );

        this.deltaX = 0;
        this.deltaY = 0;

    }

}