import { AmbientLight, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import type { GameManager } from "../../main";

export abstract class MasterScene {
  public readonly scene: Scene;
  public camera!: PerspectiveCamera;
  public light!: AmbientLight;
  protected renderer!: WebGLRenderer;
  protected game: GameManager;
  public isReady = false;
  constructor(game: GameManager) {
    this.game = game;
    this.scene = new Scene();
    this.renderer = game.renderer;
  }
  async boot() {
    await this.preload(); // can load GLTFs safely
    await this.create();

    if (!this.camera) {
      throw new Error(`${this.constructor.name}: camera was not created`);
    }
    this.resize();
    this.isReady = true;
  }
  protected async preload() {}
  protected async create() {}
  resize() {
    window.addEventListener("resize", () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(width, height);
    });
  }
  update(delta: number): void {}
}
