export class Keyboard {

    private keys = new Map<string, boolean>();

    constructor() {

        window.addEventListener("keydown", (e) => {

            this.keys.set(e.code, true);

        });

        window.addEventListener("keyup", (e) => {

            this.keys.set(e.code, false);

        });

    }

    public pressed(code: string): boolean {

        return this.keys.get(code) ?? false;

    }

}