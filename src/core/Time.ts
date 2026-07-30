export class Time {

    public delta = 0;

    public elapsed = 0;

    private previous = performance.now();

    public update() {

        const current = performance.now();

        this.delta = (current - this.previous) / 1000;

        this.elapsed += this.delta;

        this.previous = current;

    }

}